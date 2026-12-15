#!/usr/bin/env sh
set -eu
MAVEN_VERSION=3.9.9
MAVEN_BASE="${HOME}/.m2/wrapper/dists"
MAVEN_HOME="${MAVEN_BASE}/apache-maven-${MAVEN_VERSION}/apache-maven-${MAVEN_VERSION}"
if [ ! -x "${MAVEN_HOME}/bin/mvn" ]; then
  echo "Maven ${MAVEN_VERSION} not found. Downloading Maven automatically..."
  mkdir -p "${MAVEN_BASE}"
  ZIP="${TMPDIR:-/tmp}/apache-maven-${MAVEN_VERSION}-bin.zip"
  curl -fL "https://archive.apache.org/dist/maven/maven-3/${MAVEN_VERSION}/binaries/apache-maven-${MAVEN_VERSION}-bin.zip" -o "${ZIP}"
  unzip -oq "${ZIP}" -d "${MAVEN_BASE}"
fi
exec "${MAVEN_HOME}/bin/mvn" "$@"
