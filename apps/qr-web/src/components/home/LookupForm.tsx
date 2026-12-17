import { Button, TextField } from '@trace/ui';
import { useState } from 'preact/hooks';
import { useNav } from '../../nav';
import { isValidCode, lotPath, normalizeCode } from '../../router';

const FORMAT_ERROR = 'Mã lô gồm chữ in hoa, chữ số và dấu gạch ngang, ví dụ QR-80.';

/**
 * Ô tra cứu mã lô. Là form GET thật tới /tra-cuu (vẫn chạy nếu bấm trước khi script tải xong);
 * khi script đã chạy thì kiểm dạng mã tại chỗ và chuyển trang luôn.
 * Mã đúng dạng nhưng không có lô thì để trang lô báo "không tìm thấy", không kiểm hai lần.
 */
export function LookupForm({ typed }: { typed: string | null }) {
  const { to, navigate } = useNav();
  const [value, setValue] = useState(typed ?? '');
  const [error, setError] = useState<string | null>(typed !== null ? FORMAT_ERROR : null);

  const submit = (e: Event) => {
    e.preventDefault();
    const code = normalizeCode(value);
    if (!code) {
      setError('Nhập mã lô in dưới mã QR trên nhãn.');
      return;
    }
    if (!isValidCode(code)) {
      setError(FORMAT_ERROR);
      return;
    }
    navigate(to(lotPath(code)));
  };

  return (
    <form class="q-lookup" action="/tra-cuu" method="get" onSubmit={submit} noValidate>
      <TextField
        id="lookup-code"
        name="ma"
        label="Mã lô"
        placeholder="Ví dụ: QR-80"
        value={value}
        error={error}
        autocomplete="off"
        autocapitalize="characters"
        spellcheck={false}
        enterKeyHint="search"
        onInput={(e) => {
          setValue(e.currentTarget.value);
          if (error) setError(null);
        }}
      />
      <Button type="submit">Tra cứu</Button>
    </form>
  );
}
