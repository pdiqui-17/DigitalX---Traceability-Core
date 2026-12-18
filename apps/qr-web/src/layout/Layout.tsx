import type { ComponentChildren } from 'preact';
import type { Route } from '../router';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** Khung chung: liên kết bỏ qua, đầu trang, nội dung riêng của từng trang (khối xanh + thân), chân trang. */
export function Layout({ route, children }: { route: Route; children: ComponentChildren }) {
  return (
    <div class="q-site">
      <a class="q-skip" href="#main">Bỏ qua, tới nội dung</a>
      <SiteHeader route={route} />
      <main id="main" class="q-site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
