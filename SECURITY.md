# Security Checklist for Portfolio Website

## ✅ **Environment Variables Security**
- [ ] Never commit `.env` files to git
- [ ] Use `.env.local` for local development  
- [ ] Set `RESEND_API_KEY` only in Netlify environment variables
- [ ] Verify `.env*` is in `.gitignore`

## ✅ **API Security**
- [ ] API routes validate input data
- [ ] Rate limiting on contact form (built into Resend)
- [ ] Proper error handling without exposing sensitive info
- [ ] CORS configured properly

## ✅ **Dependencies Security**
- [ ] Regular `npm audit` checks
- [ ] Keep dependencies updated
- [ ] Remove unused packages
- [ ] Use exact versions for critical packages

## ✅ **Deployment Security**
- [ ] HTTPS enabled (automatic with Netlify)
- [ ] Environment variables set in Netlify dashboard only
- [ ] No sensitive data in client-side code
- [ ] Proper CSP headers (handled by Next.js)

## ✅ **Git Security**
- [ ] No sensitive files committed
- [ ] Proper `.gitignore` configuration
- [ ] Clean commit history
- [ ] GPG signing (optional but recommended)

## ✅ **Contact Form Security**
- [ ] Input validation with Zod
- [ ] Sanitized email templates
- [ ] Rate limiting via Resend
- [ ] No injection vulnerabilities

## 🔒 **Sensitive Files to NEVER Commit:**
- `.env`, `.env.local`, `.env.production`
- `*.key`, `*.pem`
- `secrets.json`, `config.json`
- `credentials.txt`, `notes.txt`
- Database files
- Backup files with sensitive data

## 📝 **Pre-Deployment Checklist:**
1. Run `npm audit` to check for vulnerabilities
2. Verify no sensitive data in code
3. Test contact form functionality
4. Check all environment variables are set in Netlify
5. Verify HTTPS is working
6. Test on multiple devices/browsers