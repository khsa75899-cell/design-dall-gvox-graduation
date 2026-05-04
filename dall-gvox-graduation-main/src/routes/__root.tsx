import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lovable App" },
      { name: "description", content: "مشروع تخرج تطبيق الدال: منصة رقمية متكاملة لتنظيم المهام والتواصل المدرسي. يتميز بواجهات ذكية ويدعم الابتكار عبر مركز GVOX الكروي ومختبرات أبحاثه التقنية" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Lovable App" },
      { property: "og:description", content: "مشروع تخرج تطبيق الدال: منصة رقمية متكاملة لتنظيم المهام والتواصل المدرسي. يتميز بواجهات ذكية ويدعم الابتكار عبر مركز GVOX الكروي ومختبرات أبحاثه التقنية" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Lovable App" },
      { name: "twitter:description", content: "مشروع تخرج تطبيق الدال: منصة رقمية متكاملة لتنظيم المهام والتواصل المدرسي. يتميز بواجهات ذكية ويدعم الابتكار عبر مركز GVOX الكروي ومختبرات أبحاثه التقنية" },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/74db38c5-561e-479d-8e7e-5db0764b3f32/id-preview-b16573e7--68051629-f41f-4a71-b36f-a648323e5e66.lovable.app-1776676094339.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/74db38c5-561e-479d-8e7e-5db0764b3f32/id-preview-b16573e7--68051629-f41f-4a71-b36f-a648323e5e66.lovable.app-1776676094339.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
