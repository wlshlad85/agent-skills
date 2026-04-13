---
name: disk-cleanup
description: Frees disk space on macOS by finding large/old files, removing duplicates, compressing archives, and offloading data to iCloud+ or a connected Windows SMB share. Use when a Mac is running low on disk space, when you need to identify safe cleanup candidates, or when archiving old files to free local storage.
---

# Disk Cleanup (macOS)

## Overview

Low disk space compounds quickly. Temporary files, duplicate downloads, old caches, and forgotten archives accumulate silently. This skill recovers space safely: identify before deleting, verify before removing originals, prefer moving over deleting. The goal is recoverable decisions — move to iCloud or SMB archive before permanent deletion.

## When to Use

- Mac is below 15 GB free (critical below 5 GB)
- Disk usage has grown unexpectedly
- Before a large project that needs working space
- Archiving old project files while keeping them accessible
- Regular maintenance to prevent storage crises

**When NOT to use:** Don't run bulk cleanup scripts without reviewing what will be affected. Don't delete anything you haven't confirmed is safe to remove.

## Prerequisites (Install Once)

All tools are free and open source:

```bash
brew install ncdu            # Interactive disk usage browser
brew install czkawka         # Duplicate finder (CLI + GUI)
brew install jdupes          # Fast CLI duplicate finder
brew install zstd            # Best compression speed/ratio
brew install dust            # Quick disk usage snapshot
```

## Process

### Step 1: Assess — Know Before You Act

Start with the built-in macOS Storage Management for a categorised overview:

```bash
open "x-apple.systempreferences:com.apple.StorageManagement-Settings.extension"
```

Then get a directory-level breakdown:

```bash
# Top-level disk usage snapshot
dust /

# Interactive exploration (read-only, safe)
ncdu -r ~
ncdu -r /
```

**Find the biggest space consumers:**

```bash
# Files > 500MB anywhere on disk (uses Spotlight index — fast)
mdfind "kMDItemFSSize > 500000000"

# Files > 100MB in home directory
mdfind "kMDItemFSSize > 100000000" -onlyin ~/

# Find disk images, videos, large media
mdfind "kMDItemContentType == 'com.apple.disk-image'"
mdfind "kMDItemContentType == 'public.movie'"
```

### Step 2: Quick Wins — Safe Cache and Temp Cleanup

These are safe to clear without review:

```bash
# Homebrew cache
brew cleanup --prune=all

# Xcode derived data (rebuilds automatically on next build)
rm -rf ~/Library/Developer/Xcode/DerivedData

# npm cache
npm cache clean --force

# Docker (only if Docker is installed and containers are not running)
docker system prune -a

# User caches (apps recreate these on demand)
du -sh ~/Library/Caches/          # Check size first
open ~/Library/Caches/            # Review in Finder before clearing
```

**Check Downloads for old files:**

```bash
# Not modified in 90 days
find ~/Downloads -mtime +90 -type f -ls

# Not accessed in 180 days
find ~/Downloads -atime +180 -type f -ls
```

### Step 3: Find Duplicate Files

**With GUI review (recommended for safety):**

```bash
# Launch the czkawka GUI — review before deleting
czkawka_gui
```

- Configure scan directory (e.g., `~/Downloads`, `~/Documents`, `~/Pictures`)
- Set comparison method to SHA-256 hash (not filename)
- Use "Move to Trash" not permanent delete on first pass

**CLI approach (fast, for large scans):**

```bash
# Report duplicates only (no deletion)
jdupes -r ~/Downloads ~/Documents

# Interactive: choose which copy to keep
jdupes -r -d ~/Downloads

# Hardlink duplicates instead of deleting (saves space, keeps all paths intact)
jdupes -r -L ~/Documents/
```

**Two-step safe approach with rmlint:**

```bash
# Generate a review script — do not run it yet
rmlint ~/Downloads ~/Documents ~/Pictures

# Review the proposed actions
less rmlint.sh

# Execute only after review
bash rmlint.sh
```

### Step 4: Compress Archivable Data

For files you want to keep but rarely access, compress before moving:

```bash
# Best speed/ratio — use for large directories
tar --zstd -cf archive.tar.zst /path/to/directory/

# Universal compatibility (Windows-readable)
zip -r archive.zip /path/to/directory/

# macOS metadata-preserving zip (Mac-to-Mac)
ditto -c -k --sequesterRsrc /path/to/directory archive.zip

# Compress a single large file
zstd largefile.bin              # Creates largefile.bin.zst
zstd --rm largefile.bin         # Compress and remove original
```

**Verify the archive is valid before removing the original:**

```bash
tar --zstd -tf archive.tar.zst | head -20    # List contents
unzip -t archive.zip                          # Test zip integrity
```

### Step 5: Move Files to iCloud+ (2 TB Storage)

The iCloud Drive path on macOS:

```bash
ICLOUD=~/Library/Mobile\ Documents/com~apple~CloudDocs
```

**Move files into iCloud Drive:**

```bash
# Create an archive folder
mkdir -p ~/Library/Mobile\ Documents/com~apple~CloudDocs/Archive

# Move a directory
mv ~/OldProjects ~/Library/Mobile\ Documents/com~apple~CloudDocs/Archive/

# Copy (safer — verify upload before deleting source)
cp -R ~/OldProjects ~/Library/Mobile\ Documents/com~apple~CloudDocs/Archive/
```

**Wait for upload to complete:**

```bash
brctl status           # Look for "caught-up" — means fully synced
```

**Force-evict to free local space immediately** (don't wait for macOS to do it automatically):

```bash
# Evict a specific folder
brctl evict ~/Library/Mobile\ Documents/com~apple~CloudDocs/Archive/

# Evict everything in iCloud Drive
find ~/Library/Mobile\ Documents/com~apple~CloudDocs -type f -print0 | \
  xargs -0 brctl evict

# Alternative (newer macOS)
fileproviderctl evict ~/Library/Mobile\ Documents/com~apple~CloudDocs/Archive/
```

**Verify space was recovered:**

```bash
df -h /
```

**What NOT to move to iCloud:**

| Do Not Move | Reason |
|---|---|
| `~/Library/` | Apps expect it locally; moving breaks them |
| `/Applications/*.app` | App bundles must stay in /Applications |
| Active Git repos with `node_modules` | Constant changes cause excessive sync traffic |
| SQLite / database files apps keep open | iCloud cannot sync locked files reliably |
| VM disk images (`.vmdk`, `.qcow2`) | Too large, constant changes |
| `/System`, `/Library`, `/usr` | System directories — never touch |

**Safe to move to iCloud:** Old project archives, PDFs, photos/videos not accessed daily, documents, completed work, ZIP/TAR archives.

### Step 6: Transfer Files to Windows SMB Share (MACArchive)

For files better suited to long-term Windows archive than iCloud:

**Mount the share:**

```bash
mkdir -p /tmp/MACArchive
mount_smbfs //username@SERVERNAME/MACArchive /tmp/MACArchive
# Replace SERVERNAME with the Windows computer's hostname or IP address
# Will prompt for password
```

**Transfer with rsync (resumable, progress display, skips Mac metadata):**

```bash
rsync -av --progress --partial \
    --exclude='.DS_Store' \
    --exclude='._*' \
    --exclude='.Spotlight-V100' \
    --exclude='.Trashes' \
    /path/to/source/ /tmp/MACArchive/destination/
```

**Verify the transfer completed correctly:**

```bash
# Checksum-based verification (re-run with -c flag)
rsync -avc --progress /path/to/source/ /tmp/MACArchive/destination/

# File count sanity check
echo "Source:      $(find /path/to/source -type f | wc -l)"
echo "Destination: $(find /tmp/MACArchive/destination -type f | wc -l)"
```

**Unmount when done:**

```bash
umount /tmp/MACArchive
```

**SMB performance tuning** — create/edit `/etc/nsmb.conf` (one-time setup):

```bash
sudo tee /etc/nsmb.conf <<'EOF'
[default]
signing_required=no
dir_cache_off=yes
notify_off=yes
EOF
```

**Prevent .DS_Store creation on network volumes:**

```bash
defaults write com.apple.desktopservices DSDontWriteNetworkStores -bool TRUE
```

## Recommended Order of Operations

Given critically low free space, act in this priority order:

```
1. Assess           → Storage Management + ncdu/dust
2. Quick wins       → brew cleanup, empty Trash, clear ~/Library/Caches
3. Duplicates       → czkawka_gui or jdupes -r ~/Downloads ~/Documents
4. Archive to SMB   → Mount MACArchive, rsync large files, verify, unmount
5. Archive to iCloud→ mv files, wait for caught-up, brctl evict
6. Compress rest    → tar --zstd for local archives you want to keep
```

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll need that file someday" | Move it to iCloud or SMB — don't delete, but don't keep it local. |
| "It's probably a duplicate but I'm not sure" | Use czkawka's SHA-256 hash comparison to be certain before acting. |
| "I'll compress it later" | Compression takes minutes; recovery from accidental deletion doesn't have a later. |
| "The cache will rebuild" | True for `~/Library/Caches`. Not true for `~/Library/Application Support`. Know the difference. |
| "rsync is overkill, I'll just drag in Finder" | Finder gives no progress, no verification, and no resume on failure for large transfers. Use rsync. |

## Red Flags

- Running `rm -rf` on directories you haven't inspected
- Deleting originals before verifying iCloud upload (`brctl status` shows `caught-up`)
- Clearing `~/Library/Application Support/` — this contains app data, not caches
- Using `jdupes -d` without reviewing the list first in a directory you don't know well
- Compressing with `zip` then deleting the source before testing `unzip -t`
- Running `docker system prune -a` while containers you care about are stopped (it removes them)

## Verification

After cleanup:

- [ ] `df -h /` shows meaningful free space increase
- [ ] No app is broken (launch and spot-check apps whose caches were cleared)
- [ ] iCloud transfers: `brctl status` shows `caught-up` before originals were removed
- [ ] SMB transfers: rsync re-run with `-c` flag confirms checksum match
- [ ] Compressed archives: `tar -tf` or `unzip -t` confirms integrity before source deleted
- [ ] Duplicate removals: at least one copy of every deleted duplicate confirmed present elsewhere

## See Also

- `references/` — supplementary checklists
- Apple Support: [Free up storage space on Mac](https://support.apple.com/en-us/102624)
- Apple Support: [Desktop & Documents in iCloud](https://support.apple.com/en-us/109344)
- czkawka: [github.com/qarmin/czkawka](https://github.com/qarmin/czkawka)
- jdupes: [github.com/jbruchon/jdupes](https://github.com/jbruchon/jdupes)
