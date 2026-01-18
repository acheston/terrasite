# Terra Lynch - Personal Website

A personal website for educator Terra Lynch, built with Next.js 14 and featuring a simple, self-hosted CMS interface.

## Features

### Public Pages
- **Home** - Landing page with recent blog posts
- **Services** - Information about educational services offered
- **Testimonials** - Client testimonials
- **Publications** - Published works and articles
- **Messy Art Camp** - Information about art camp programs
- **Blog** - Blog post listings and individual posts
- **Contact** - Contact information and form

### Admin CMS Interface
- Simple password-protected admin interface at `/admin`
- Edit existing pages and create new ones
- Manage blog posts (create, edit, delete)
- Content stored in JSON files (pages) and Markdown files (blog posts)
- No database required - all content is file-based

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **React Markdown** - Markdown rendering for blog posts
- **Gray Matter** - Frontmatter parsing for blog posts
- **Bcryptjs** - Password hashing for admin authentication

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### First-Time Setup

1. **Access the admin interface**: Navigate to `/admin/login`
   - Default password: `admin`
   - **Important**: Change this password immediately in production!

2. **Create initial pages**: Use the admin interface to create your pages:
   - Services
   - Testimonials
   - Publications
   - Messy Art Camp
   - Contact

3. **Set up your home page**: Edit the home page through the admin interface.

## Content Management

### Pages
Pages are stored as JSON files in `/content/pages/`. Each page has:
- `title` - Display title
- `slug` - URL slug (e.g., "services" for `/services`)
- `content` - HTML content

### Blog Posts
Blog posts are stored as Markdown files in `/content/blog/`. Each post includes:
- Frontmatter with `title`, `date`, and `excerpt`
- Markdown content for the post body

### Admin Interface
Access the admin interface at `/admin` (you'll be redirected to login if not authenticated).

The admin interface allows you to:
- View all pages and blog posts
- Create new pages or posts
- Edit existing content
- Delete pages or posts

## Security Notes

⚠️ **Before deploying to production:**

1. **Change the admin password**:
   - Set `ADMIN_PASSWORD_HASH` environment variable with a bcrypt hash
   - Or modify the authentication in `lib/auth.ts` to use a more secure method

2. **Set a secure session secret**:
   - Set `SESSION_SECRET` environment variable to a random string

3. **Enable HTTPS**: Ensure your production site uses HTTPS for secure cookie transmission

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin CMS interface
│   ├── api/               # API routes for CMS operations
│   ├── blog/              # Blog pages
│   └── [slug]/            # Dynamic page routes
├── components/            # React components
│   ├── AdminDashboard.tsx
│   ├── BlogEditor.tsx
│   └── PageEditor.tsx
├── lib/                   # Utility functions
│   ├── auth.ts           # Authentication helpers
│   ├── blog.ts           # Blog post management
│   └── content.ts        # Page content management
└── content/              # Content storage (created at runtime)
    ├── pages/            # JSON files for pages
    └── blog/             # Markdown files for blog posts
```

## Deployment

This site can be deployed to any platform that supports Next.js:

- **Vercel** (recommended) - `vercel deploy`
- **Netlify** - Connect your Git repository
- **Self-hosted** - Build with `npm run build` and serve with `npm start`

The `/content` directory will be created automatically when pages are created through the admin interface.

## Open Source & Free

This CMS solution is:
- ✅ **100% open source** - All code is available and modifiable
- ✅ **Completely free** - No external services or subscriptions required
- ✅ **Self-hosted** - Full control over your content and data
- ✅ **No database** - Simple file-based storage (JSON + Markdown)

## License

This project is open source and available under the MIT License.
