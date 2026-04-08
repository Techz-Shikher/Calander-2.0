# Deployment Guide

## 🚀 Deploy to Vercel (Recommended - 2 Minutes)

### Option 1: CLI Deploy

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy (from project directory)
vercel

# 3. Follow prompts to connect your GitHub account (optional)
# 4. Your live app will be ready!
```

### Option 2: GitHub Integration

1. Push this project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Interactive Calendar"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/interactive-calendar.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Your site is live! 🎉

### Result
- Live URL: `your-project.vercel.app`
- Automatic deployments on git push
- Free SSL certificate
- Optimal performance

---

## 📦 Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)

3. Click "Add new site" → "Deploy manually"

4. Drag and drop the `.next` folder

5. Your site is live! 🎉

---

## 🐳 Deploy with Docker

### Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Build and Run:

```bash
# Build image
docker build -t interactive-calendar .

# Run container
docker run -p 3000:3000 interactive-calendar
```

---

## ☁️ Deploy to AWS Amplify

```bash
# 1. Install AWS Amplify CLI
npm install -g @aws-amplify/cli

# 2. Initialize Amplify
amplify init

# 3. Publish
amplify publish
```

---

## 💻 Manual Deployment (VPS/Server)

```bash
# 1. SSH into your server
ssh user@your-server.com

# 2. Clone repository
git clone https://github.com/YOUR_USERNAME/interactive-calendar.git
cd interactive-calendar

# 3. Install dependencies
npm install

# 4. Build
npm run build

# 5. Start with PM2 (recommended)
npm install -g pm2
pm2 start npm --name "calendar" -- start
pm2 save

# 6. Set up nginx as reverse proxy
# Point nginx to http://localhost:3000
```

---

## 📊 Performance Metrics

After deployment, check:

- **Vercel Analytics**: Automatic insights at `your-project.vercel.app`
- **Lighthouse**: Test at [web.dev](https://web.dev)
- **PageSpeed**: Test at [pagespeed.web.dev](https://pagespeed.web.dev)

---

## 🔒 Environment Variables

This app doesn't need any environment variables for basic operation, but to add them:

1. Create `.env.local` locally:
   ```
   NEXT_PUBLIC_API_URL=https://api.example.com
   ```

2. In Vercel dashboard:
   - Project Settings → Environment Variables
   - Add your variables

3. Redeploy for changes to take effect

---

## 📱 Testing Live Deployment

After deploying:

1. **Open on desktop**: Full side-by-side layout
2. **Open on mobile**: Stacked responsive layout
3. **Test date selection**: Click ranges
4. **Test notes**: Add notes and refresh page
5. **Test dark mode**: Toggle theme
6. **Test persistence**: Check localStorage works

---

## 🆘 Troubleshooting Deployment

### Build fails?
```bash
npm run build
# Check for errors, usually TypeScript or import issues
```

### Performance issues?
- Check bundle size: `npm i -g webpack-bundle-analyzer`
- Optimize images: Use next/image component
- Enable gzip compression in your host

### Data not persisting?
- Verify localStorage is enabled
- Check browser DevTools > Application tab
- Test in private/incognito mode

---

## 📈 Monitoring

### Vercel Monitoring
- Automatic performance analytics
- Error tracking
- Real-time deployment logs

### Custom Monitoring
- Set up Sentry for error tracking
- Use web-vitals for performance

```bash
npm install web-vitals
```

---

## 🔄 Continuous Deployment

### With GitHub:
1. Push to `main` branch
2. Vercel automatically deploys
3. Preview deployments for PRs

### With Custom Actions:
Set up GitHub Actions in `.github/workflows/deploy.yml`

---

## 📧 Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Netlify Docs**: https://docs.netlify.com

---

**Your calendar is ready to share with the world! 🗓️**

Choose Vercel for best experience with Next.js.
