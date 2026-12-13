---
title: Encryption keys
description: Where Hinata's master key lives, how to keep it in OpenBao with Docker Compose or Helm, how to switch without downtime, rotate it and recover.
---

# Encryption keys

Hinata encrypts the secrets it stores in MongoDB before they reach the database:
2FA secrets, SMTP, IMAP, SSO, LDAP and Git provider passwords, mailbox passwords and
the push gateway secret. Each value is encrypted with a data key (AES-256-GCM), and
the data keys are stored wrapped under one **master key**. This page is about that
master key.

The server does not start without one.

## Three ways to provide the master key

| Way | How | Good for |
| --- | --- | --- |
| A key in the environment | `HINATA_DATA_SECRET` | Trying Hinata out, small installations |
| Bundled OpenBao | `./deploy/openbao/setup.sh` (Compose) or `kms.openbao.enabled=true` (Helm) | Most installations |
| Your own OpenBao or Vault-compatible Transit | `HINATA_KMS_*` (Compose) or `kms.external.*` (Helm) | Operators who already run a key service |

**We recommend a key service.** With `HINATA_DATA_SECRET` the master key sits in the
server's environment, so anyone who can read the environment of the container, or
the `.env` file, can unwrap every data key. With OpenBao the master key never leaves
OpenBao: Hinata only asks it to wrap and unwrap data keys over TLS, with a policy
that allows nothing else. OpenBao also writes an audit log of every request.

## Key in the environment

Generate the key once and keep it with your backups:

```bash
openssl rand -base64 32
```

```properties
HINATA_DATA_SECRET=<the value>
```

!!! danger
    Don't change or remove `HINATA_DATA_SECRET` once data is stored with it. Without
    it, the stored secrets can't be read again. To move away from it, switch to a key
    service (see [Switching](#switching-without-downtime)).

## Bundled OpenBao with Docker Compose

The server repository ships OpenBao as the Compose profile `kms`. Run the setup once,
in the directory with `docker-compose.yml` and `.env`:

```bash
./deploy/openbao/setup.sh
docker compose up -d
```

The script:

- creates OpenBao's unseal key and a TLS certificate in `deploy/openbao/secrets/`
- starts OpenBao with raft storage, TLS and an audit log in its container log
- sets up Transit with the key `hinata`, a policy that only allows wrapping and
  unwrapping with it, and an AppRole for the server
- revokes the root token and prints a **recovery key** once
- adds the `HINATA_KMS_*` settings to `.env` and turns on the `kms` profile

Running it again changes nothing that exists. `./deploy/openbao/smoke-test.sh` runs
the whole setup in a throwaway copy of the stack and checks it.

!!! warning "Keep the recovery key offline"
    You need the recovery key only to change OpenBao's setup later
    (`bao operator generate-root`). Store it apart from the server.

## Bundled OpenBao with Helm

```yaml
kms:
  openbao:
    enabled: true
```

The chart runs OpenBao next to the server. The server signs in with its
ServiceAccount (Kubernetes auth, token audience `openbao`). OpenBao prints the
recovery key once in the log of its `init` container:

```bash
kubectl -n hinata logs hinata-openbao-0 -c init
```

For Argo CD or Flux, bring OpenBao's certificate and unseal key as your own Secrets
(`kms.openbao.tls.existingSecret`, `kms.openbao.seal.existingSecret`). Details are in
the [chart README](https://github.com/hinata-platform/helm-charts/tree/main/charts/hinata#key-service-openbao).

## Your own OpenBao

Prepare Transit in your OpenBao (or a Vault-compatible server):

```bash
bao secrets enable transit
bao write -f transit/keys/hinata
bao policy write hinata-server - <<'EOF'
path "transit/encrypt/hinata" { capabilities = ["update"] }
path "transit/decrypt/hinata" { capabilities = ["update"] }
path "transit/keys/hinata"    { capabilities = ["read"] }
EOF
```

Then give the server a way to sign in, and set:

| Variable | Meaning | Default |
| --- | --- | --- |
| `HINATA_KMS_PROVIDER` | `openbao` wraps new data keys in OpenBao, `local` with `HINATA_DATA_SECRET` | `local` |
| `HINATA_KMS_ADDRESS` | Address of OpenBao, `https://` only | |
| `HINATA_KMS_CA_CERT` | CA certificate (PEM) when OpenBao's certificate isn't publicly signed | |
| `HINATA_KMS_TRANSIT_MOUNT` | Transit mount | `transit` |
| `HINATA_KMS_KEY_NAME` | Transit key | `hinata` |
| `HINATA_KMS_AUTH` | `approle`, `kubernetes` or `token` | `approle` (Compose), `kubernetes` (otherwise) |
| `HINATA_KMS_ROLE_ID`, `HINATA_KMS_SECRET_ID_FILE` | AppRole sign-in | |
| `HINATA_KMS_ROLE` | Kubernetes role | `hinata-server` |
| `HINATA_KMS_TOKEN_FILE` | File with a token, for `token` | |

At every start the server wraps and unwraps a test key once. A wrong address, a
missing permission or a sealed OpenBao stops the start with a message naming the
cause.

## Switching without downtime

While both `HINATA_DATA_SECRET` and a key service are configured, the server can read
data keys from both. `HINATA_KMS_PROVIDER` decides where new ones go.

1. Keep `HINATA_DATA_SECRET` and add the key service with
   `HINATA_KMS_PROVIDER=openbao`.
2. Restart the server. At the start it wraps every existing data key again with
   OpenBao; the log line `data keys wrapped again: <n>` shows how many.
3. Remove `HINATA_DATA_SECRET` and restart.

To go back, set `HINATA_KMS_PROVIDER=local` while both are still configured, and
restart.

## Rotation

To rotate the master key in OpenBao, run with a token that may do so (the server's
own policy may not):

```bash
bao write -f transit/keys/hinata/rotate
```

Old data keys stay readable. At its next start the server wraps every data key again
with the newest key version. `HINATA_DATA_SECRET` can't be rotated; move to a key
service instead.

## When something goes wrong

| What happened | What to do |
| --- | --- |
| The server doesn't start: OpenBao is sealed | OpenBao didn't find its unseal key. Restore `deploy/openbao/secrets/unseal-1.key` (Compose) or the Secret `<release>-openbao-seal` (Helm) and restart OpenBao. |
| The server doesn't start: permission denied | The AppRole secret ID, the ServiceAccount or the policy no longer fits. Make a root token with the recovery key (`bao operator generate-root`) and run the setup again. |
| OpenBao's volume is lost | Restore the volume from your backup **together with** the unseal key. Without both, the stored secrets can't be read: people re-enroll 2FA and admins enter the integration passwords again. All other data is unaffected. |

!!! warning "What the static seal does and doesn't protect"
    The bundled OpenBao unseals itself with a key stored next to it, so it comes back
    on its own after a restart. That keeps the master key out of Hinata's environment
    and out of database dumps. It does not protect against someone who has both the
    unseal key and OpenBao's volume, for example root on the host. Back up the two
    separately. For more, run OpenBao with a seal backed by an HSM or a cloud KMS, or
    with a manual unseal after every restart.
