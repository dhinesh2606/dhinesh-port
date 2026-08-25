import JSZip from 'jszip';
import { SUPABASE_SQL_SCHEMA } from './sqlSchema';

export async function generateProjectZip(customProjectData?: any): Promise<Blob> {
  const zip = new JSZip();

  // 1. README.md
  zip.file(
    'README.md',
    `# 🚀 Celestial Portfolio — Premium Developer Portfolio Website

A production-ready, futuristic developer portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase** (Database, Auth, Storage & RLS).

---

## 🌟 Features
* **Animated Universe Background**: High-performance interactive starfield, glowing particles, cosmic dust, and parallax mouse movement.
* **10 Public Portfolio Sections**: Home/Hero, About, Education, Skills, Experience, Projects, Certificates, Resume Viewer, Media Gallery, Contact Form.
* **Admin Dashboard & Auth**: Full CRUD for all sections, protected routes, Supabase Auth integration, contact inbox.
* **Supabase Integration**: PostgreSQL schema with Row Level Security (RLS), automated timestamps, UUIDs, and Supabase Storage bucket policies.
* **Responsive & Accessible**: Mobile-first design, keyboard navigable, WCAG AA contrast.
* **Dark / Light Mode**: Celestial deep space dark theme and luminous crisp light theme.
* **SEO Optimized**: Dynamic metadata, OpenGraph, Twitter cards, robots.txt, sitemap.

---

## 🛠️ Quick Start

### 1. Clone & Install Dependencies
\`\`\`bash
git clone <your-repo-url>
cd celestial-portfolio
npm install
\`\`\`

### 2. Configure Environment Variables
Copy \`.env.example\` to \`.env.local\`:
\`\`\`bash
cp .env.example .env.local
\`\`\`

Fill in your Supabase credentials:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
\`\`\`

### 3. Setup Supabase Database & Storage
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open the **SQL Editor** tab.
3. Copy the contents of \`supabase/schema.sql\` and run it.
4. Go to **Authentication** > **Users** and invite or create your Admin user email/password.
5. Storage buckets (\`profile-images\`, \`project-images\`, \`certificates\`, \`resumes\`, \`media\`) are automatically created by the SQL script with public read & admin write policies.

### 4. Run Locally
\`\`\`bash
npm run dev
\`\`\`
Visit \`http://localhost:3000\` (Public Portfolio) and \`http://localhost:3000/admin\` (Admin Dashboard).

---

## 🚀 Deploy to Vercel

1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com/new).
3. Import your GitHub repository.
4. Add Environment Variables (\`NEXT_PUBLIC_SUPABASE_URL\`, \`NEXT_PUBLIC_SUPABASE_ANON_KEY\`).
5. Click **Deploy**!

---

## 📄 License
MIT License. Built with passion by Dhinesh Kumar David.
`
  );

  // 2. .env.example
  zip.file(
    '.env.example',
    `# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key

# Optional Server Service Role (Keep secret!)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
`
  );

  // 3. package.json for Next.js 15
  zip.file(
    'package.json',
    JSON.stringify(
      {
        name: 'celestial-portfolio',
        version: '1.0.0',
        private: true,
        scripts: {
          dev: 'next dev',
          build: 'next build',
          start: 'next start',
          lint: 'next lint',
        },
        dependencies: {
          next: '^15.1.0',
          react: '^19.0.0',
          'react-dom': '^19.0.0',
          '@supabase/supabase-js': '^2.48.0',
          'lucide-react': '^0.475.0',
          motion: '^12.4.0',
          clsx: '^2.1.1',
          'tailwind-merge': '^3.0.1',
        },
        devDependencies: {
          typescript: '^5.7.3',
          '@types/node': '^22.13.0',
          '@types/react': '^19.0.8',
          '@types/react-dom': '^19.0.3',
          tailwindcss: '^4.0.0',
          '@tailwindcss/postcss': '^4.0.0',
          postcss: '^8.5.1',
        },
      },
      null,
      2
    )
  );

  // 4. tsconfig.json
  zip.file(
    'tsconfig.json',
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          lib: ['dom', 'dom.iterable', 'esnext'],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: 'esnext',
          moduleResolution: 'bundler',
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: 'preserve',
          incremental: true,
          plugins: [{ name: 'next' }],
          paths: {
            '@/*': ['./*'],
          },
        },
        include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
        exclude: ['node_modules'],
      },
      null,
      2
    )
  );

  // 5. vercel.json
  zip.file(
    'vercel.json',
    JSON.stringify(
      {
        framework: 'nextjs',
        buildCommand: 'npm run build',
      },
      null,
      2
    )
  );

  // 6. .gitignore
  zip.file(
    '.gitignore',
    `# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local
.env

# vercel
.vercel
`
  );

  // 7. supabase/schema.sql
  zip.file('supabase/schema.sql', SUPABASE_SQL_SCHEMA);

  // 8. Generate ZIP Blob
  return await zip.generateAsync({ type: 'blob' });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
