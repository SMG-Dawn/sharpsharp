# Backup Strategy for GoDrop

## Overview

This document outlines the backup and disaster recovery strategy for the GoDrop e-commerce platform.

## Backup Components

### 1. Database Backups

#### Prisma Postgres (Vercel)
- **Automatic Backups**: Prisma Postgres includes automatic daily backups
- **Retention**: 7 days of point-in-time recovery
- **Manual Backups**: Available via Prisma dashboard

#### Manual Backup Script
Create `scripts/backup-db.sh`:
```bash
#!/bin/bash
# Database backup script

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="backup_${DATE}.sql"

# Export database
pg_dump $DATABASE_URL > $BACKUP_FILE

# Compress
gzip $BACKUP_FILE

# Upload to cloud storage (AWS S3, Google Cloud Storage, etc.)
# aws s3 cp ${BACKUP_FILE}.gz s3://your-backup-bucket/

echo "Backup completed: ${BACKUP_FILE}.gz"
```

### 2. Environment Variables Backup

#### Export from Vercel
```bash
# Export all environment variables
vercel env pull .env.backup
```

#### Store Securely
- Use a password manager (1Password, LastPass)
- Encrypt backup files
- Store in secure cloud storage

### 3. Code Backup

#### Git Repository
- ✅ Primary backup: GitHub repository
- ✅ Branch protection on `main`
- ✅ Regular commits and tags

#### Additional Backups
- Mirror to GitLab or Bitbucket
- Regular exports of codebase

### 4. Media/Assets Backup

#### Image Storage
- Current: Local files in `/public/images`
- Recommended: Use cloud storage (AWS S3, Cloudinary, Uploadthing)

#### Backup Strategy
```typescript
// Example: Backup images to S3
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'

async function backupImage(imagePath: string) {
  const s3 = new S3Client({ region: 'us-east-1' })
  const fileContent = await fs.readFile(imagePath)
  
  await s3.send(new PutObjectCommand({
    Bucket: 'godrop-backups',
    Key: `images/${Date.now()}-${path.basename(imagePath)}`,
    Body: fileContent
  }))
}
```

## Backup Schedule

### Daily Backups
- ✅ Database: Automatic (Prisma Postgres)
- ⬜ Environment variables: Weekly export
- ⬜ Code: Continuous (Git)

### Weekly Backups
- ⬜ Full database export
- ⬜ Environment variables snapshot
- ⬜ Configuration files

### Monthly Backups
- ⬜ Complete system snapshot
- ⬜ Off-site backup verification
- ⬜ Disaster recovery test

## Backup Storage Locations

### Primary Storage
- **Database**: Prisma Postgres (automatic)
- **Code**: GitHub repository
- **Environment**: Vercel dashboard + encrypted backup

### Secondary Storage (Recommended)
- **AWS S3**: For database dumps and media
- **Google Cloud Storage**: Alternative option
- **Local Storage**: Encrypted backups on secure server

## Disaster Recovery Plan

### Recovery Time Objective (RTO)
- **Target**: < 4 hours
- **Critical**: < 1 hour for database

### Recovery Point Objective (RPO)
- **Target**: < 1 hour data loss
- **Critical**: < 15 minutes for orders

### Recovery Procedures

#### Database Recovery
1. Access Prisma dashboard
2. Select point-in-time recovery
3. Restore to new database
4. Update `DATABASE_URL`
5. Verify data integrity

#### Application Recovery
1. Deploy from GitHub
2. Restore environment variables
3. Run database migrations
4. Verify functionality
5. Monitor for issues

#### Full System Recovery
1. Provision new Vercel project
2. Connect to restored database
3. Deploy application
4. Restore environment variables
5. Verify all services
6. Update DNS if needed

## Backup Verification

### Regular Testing
- ✅ Test database restore monthly
- ⬜ Verify backup integrity
- ⬜ Test disaster recovery procedure
- ⬜ Document recovery time

### Backup Validation
```bash
# Verify backup file
pg_restore --list backup.sql.gz

# Test restore to temporary database
createdb test_restore
pg_restore -d test_restore backup.sql.gz
```

## Automated Backup Script

Create `scripts/automated-backup.sh`:
```bash
#!/bin/bash
set -e

# Configuration
BACKUP_DIR="./backups"
DATE=$(date +%Y%m%d_%H%M%S)
RETENTION_DAYS=30

# Create backup directory
mkdir -p $BACKUP_DIR

# Database backup
echo "Backing up database..."
pg_dump $DATABASE_URL | gzip > $BACKUP_DIR/db_${DATE}.sql.gz

# Environment variables backup
echo "Backing up environment variables..."
vercel env pull $BACKUP_DIR/env_${DATE}.env

# Cleanup old backups
echo "Cleaning up old backups..."
find $BACKUP_DIR -name "*.sql.gz" -mtime +$RETENTION_DAYS -delete
find $BACKUP_DIR -name "*.env" -mtime +$RETENTION_DAYS -delete

echo "Backup completed successfully"
```

## Backup Security

### Encryption
- Encrypt database backups at rest
- Use encrypted storage (S3 with encryption)
- Encrypt environment variable backups

### Access Control
- Limit backup access to admins only
- Use secure authentication
- Audit backup access logs

### Compliance
- Follow GDPR requirements for data backups
- Implement data retention policies
- Document backup procedures

## Monitoring Backups

### Backup Status Monitoring
- Set up alerts for failed backups
- Monitor backup storage usage
- Track backup completion times

### Health Checks
```typescript
// Check backup status
async function checkBackupHealth() {
  const lastBackup = await getLastBackupTime()
  const hoursSinceBackup = (Date.now() - lastBackup) / (1000 * 60 * 60)
  
  if (hoursSinceBackup > 25) {
    alert('Backup is overdue!')
  }
}
```

## Best Practices

1. **3-2-1 Rule**
   - 3 copies of data
   - 2 different media types
   - 1 off-site backup

2. **Regular Testing**
   - Test restore procedures monthly
   - Verify backup integrity
   - Document recovery times

3. **Automation**
   - Automate backup processes
   - Set up monitoring and alerts
   - Regular cleanup of old backups

4. **Documentation**
   - Document all backup procedures
   - Keep recovery runbooks updated
   - Train team on recovery procedures

## Next Steps

1. ✅ Set up automated database backups
2. ⬜ Configure backup storage (S3)
3. ⬜ Create backup verification script
4. ⬜ Set up backup monitoring
5. ⬜ Test disaster recovery procedure
6. ⬜ Document recovery runbook


