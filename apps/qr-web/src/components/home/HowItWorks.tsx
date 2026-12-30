/** Ba bước từ nơi trồng tới tay người mua. Đánh số vì đây đúng là một trình tự. Không gắn với một sản phẩm cụ thể. */
const STEPS = [
  {
    title: 'Nông hộ ghi việc canh tác',
    text: 'Từ lúc gieo trồng tới khi thu hoạch, mỗi việc canh tác được ghi lại kèm ảnh và phiếu.',
  },
  {
    title: 'Doanh nghiệp ghi các khâu sau thu hoạch',
    text: 'Thu mua, gộp nguyên liệu từ nhiều nơi trồng, vận chuyển, chế biến và đóng gói thành từng lô có mã riêng.',
  },
  {
    title: 'Người kiểm tra xác nhận',
    text: 'Một người khác xem lại hồ sơ của một số việc. Trang chỉ hiện đúng những gì đã được ghi, kể cả chỗ còn thiếu.',
  },
];

export function HowItWorks() {
  return (
    <section class="q-home-part" aria-labelledby="how-title">
      <h2 id="how-title" class="q-block-title">Từ nơi trồng tới tay bạn</h2>
      <ol class="q-how-list">
        {STEPS.map((s, i) => (
          <li key={s.title} class="q-how-step">
            <span class="q-how-num t-num" aria-hidden="true">{i + 1}</span>
            <h3 class="q-how-title">{s.title}</h3>
            <p class="q-how-text">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
