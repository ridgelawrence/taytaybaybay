#!/bin/sh
# Copies the page into the folder cPanel serves for the site. Run by cPanel from .cpanel.yml, in the repository's folder.
# It asks cPanel where that folder is, so no account name or path is written here.
set -eu
site=taylormurphystudio.net
root=$(/usr/local/cpanel/bin/uapi --output=json DomainInfo single_domain_data domain="$site" | grep -o '"documentroot":"[^"]*"' | cut -d'"' -f4)
[ -d "$root" ] || { echo "Could not find the folder for $site (got: '$root')" >&2; exit 1; }
cp index.html soon.css soon.js zinnia-draw.js zinnia.png "$root/"
echo "Deployed to $root"
