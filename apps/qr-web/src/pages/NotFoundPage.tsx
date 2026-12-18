import { Button, Card, StateView } from '@trace/ui';
import { useNav, useTitle } from '../nav';

export function NotFoundPage() {
  const { to, navigate } = useNav();
  useTitle('Không có trang này');
  return (
    <>
      <div class="q-hero q-hero-slim" />
      <div class="q-wrap q-body">
        <Card class="q-state-card">
          <StateView
            icon="search"
            title="Không có trang này"
            action={<Button href={to('/')} onNavigate={navigate}>Về trang chủ</Button>}
          >
            <p>Không có trang nào ở địa chỉ này. Nếu bạn vừa quét mã, hãy quét lại hoặc nhập mã lô ở trang chủ.</p>
          </StateView>
        </Card>
      </div>
    </>
  );
}
