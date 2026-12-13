---
title: Kubernetes and Helm
description: Run Hinata on Kubernetes with the official Helm chart, with MongoDB over TLS and X.509, SeaweedFS and Ingress.
---

# Kubernetes and Helm

There is an official Helm chart for Kubernetes. It sets up everything the
[Compose guide](/en/deployment.html) does by hand: the secrets, the MongoDB
certificates, the replica set, the X.509 user of the server and the storage
bucket. You only give it the addresses Hinata should be reachable at.

The chart lives in
[hinata-platform/helm-charts](https://github.com/hinata-platform/helm-charts).

## What gets installed

| Part | Image | Role |
| --- | --- | --- |
| **Server** | `ghcr.io/hinata-platform/hinata-server` | The API. An init container builds the Java key stores from the certificates and waits until MongoDB answers. |
| **Web app** | `ghcr.io/hinata-platform/hinata-app` | The web client. Turn it off with `app.enabled=false`. |
| **MongoDB** | `mongo:8.0` | A replica set that only accepts TLS. The server signs in with a client certificate. |
| **SeaweedFS** | `chrislusf/seaweedfs` | S3 storage for attachments and avatars, encrypted at rest. |

You can replace MongoDB and SeaweedFS with your own services, see below.

## Requirements

- Kubernetes 1.27 or newer and Helm 3.8 or newer
- a default StorageClass for the MongoDB and SeaweedFS volumes
- an ingress controller and certificates, for example with cert-manager
- two DNS names, for example `api.example.com` for the server and
  `hinata.example.com` for the web app

## Install

Create a file `hinata-values.yaml`:

```yaml
serverUrl: https://api.example.com
appUrl: https://hinata.example.com

ingress:
  enabled: true
  className: nginx
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt

server:
  # Pod network of your cluster, so rate limits see the real client address
  trustedProxies: 10.42.0.0/16
  mail:
    host: smtp.example.com
    port: 587
    username: hinata@example.com
    from: Hinata <hinata@example.com>
```

Then install the chart. Pass the SMTP password on the command line so it stays
out of the file:

```bash
helm repo add hinata https://hinata.ahmadre.com/helm-charts
helm repo update

helm install hinata hinata/hinata \
  --namespace hinata --create-namespace \
  -f hinata-values.yaml \
  --set secrets.smtpPassword='your-smtp-password'
```

The chart is also published as an OCI artifact:

```bash
helm install hinata oci://ghcr.io/hinata-platform/charts/hinata \
  --namespace hinata --create-namespace -f hinata-values.yaml
```

The first start takes a few minutes. MongoDB sets up its replica set, SeaweedFS
creates the bucket and then the server connects. Once all pods are ready, check
the installation:

```bash
kubectl -n hinata get pods
helm test hinata -n hinata
```

`helm test` checks that the server is ready and reaches its database, and that
the web app answers.

Then open the web app or one of the Hinata apps and connect to your `serverUrl`.
The [setup wizard](/en/setup-wizard.html) creates your organization and the first
administrator.

!!! info "Trying it without an Ingress"
    Without `ingress.enabled` the chart only creates Services. To try it,
    `kubectl -n hinata port-forward svc/hinata-server 8080:80` is enough. Then
    enter `http://localhost:8080` as the server in the app.

## Back up the secrets

The chart creates all keys at the first install and reads them back from the
cluster on every upgrade. They live in two Secrets:

- `hinata` with the key for sign-in tokens, the calendar key and the SeaweedFS
  credentials
- `hinata-mongodb-tls` with the certificate authority, the certificates, the
  replica set key and the password of the MongoDB administrator `root`

`helm uninstall` leaves both Secrets and the volumes in place, so a new install
can read the data again. Still keep a copy outside the cluster:

```bash
kubectl -n hinata get secret hinata hinata-mongodb-tls -o yaml > hinata-secrets.yaml
```

!!! warning "Without seaweedfs-sse-kek the files are lost"
    SeaweedFS encrypts every file with the key `seaweedfs-sse-kek`. If it is
    lost, nobody can read the stored files again. Keep the copy apart from the
    volume backups.

For the data itself, back up the volumes, for example with Velero. Or use
`mongodump` and a copy of the bucket. See [Backups](/en/backups.html).

## Argo CD and Flux

Argo CD and Flux render the chart without access to the cluster. The chart then
can't read the existing keys and would create new ones on every sync. In that
case create the two Secrets yourself, for example with Sealed Secrets or External
Secrets, and name them:

```yaml
secrets:
  existingSecret: hinata-secrets
mongodb:
  tls:
    existingSecret: hinata-mongodb-tls
```

The keys both Secrets need are listed in the
[chart README](https://github.com/hinata-platform/helm-charts/tree/main/charts/hinata#gitops-argo-cd-flux).

## Your own database or storage

To use an existing MongoDB, point the chart at it. It has to be a replica set,
because Hinata uses transactions:

```yaml
mongodb:
  enabled: false
  external:
    uri: mongodb://db1:27017,db2:27017/hinata?replicaSet=rs0&tls=true&authMechanism=MONGODB-X509&authSource=$external
    tls:
      existingSecret: my-mongodb-certificates   # ca.crt, client.crt, client.key
```

Instead of SeaweedFS you can use an S3 service such as AWS S3, Cloudflare R2 or
MinIO:

```yaml
seaweedfs:
  enabled: false
storage:
  s3:
    endpoint: https://s3.eu-central-1.amazonaws.com
    bucket: my-hinata-bucket
    region: eu-central-1
    addressingStyle: virtual
    sse: AES256
```

Pass the credentials with `--set secrets.s3AccessKey=…` and
`--set secrets.s3SecretKey=…`. For Azure Blob Storage set `storage.provider=azure`
and `secrets.azureConnectionString`. The [Object storage](/en/storage.html) page
explains the provider options.

## More settings

Anything from the [Configuration reference](/en/configuration.html) goes under
`server.env`:

```yaml
server:
  env:
    HINATA_ICS_ALLOWED_HOSTS: calendar.example.com
    HINATA_APP_MIN_VERSION: "1.2.0"
```

The most important chart values:

| Value | Meaning |
| --- | --- |
| `serverUrl` | Public address of the server. Required. |
| `appUrl` | Public address of the web app. |
| `server.trustedProxies` | Address range of your ingress controller as CIDR. |
| `server.mail.*` | SMTP server. Without `host` Hinata sends no mail. |
| `server.setup.*` | Create the organization and first administrator at the first start, without the wizard. |
| `mongodb.persistence.size` | Size of the MongoDB volume, 20 Gi by default. |
| `seaweedfs.persistence.size` | Size of the file volume, 50 Gi by default. |
| `kms.openbao.enabled` | Keep the master key in OpenBao in the cluster (recommended), see [Encryption keys](/en/encryption-keys.html). |
| `kms.external.*` | Use your own OpenBao or Vault-compatible Transit instead. |
| `networkPolicy.enabled` | Only the server may reach MongoDB, SeaweedFS and OpenBao. |

All values are in
[values.yaml](https://github.com/hinata-platform/helm-charts/blob/main/charts/hinata/values.yaml).

## Updates

By default the server and the web app follow the `latest` tag and pull the image
on every pod start. To get the newest build:

```bash
helm repo update
helm upgrade hinata hinata/hinata -n hinata -f hinata-values.yaml
kubectl -n hinata rollout restart deployment/hinata-server deployment/hinata-app
```

To decide exactly which build runs, set `server.image.digest` and
`app.image.digest` to the digest of the image.
