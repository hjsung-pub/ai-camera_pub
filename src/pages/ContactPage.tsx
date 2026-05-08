import { useAppState } from '../store/AppStateContext';

const PAGE_KEY = 'contact';

export const ContactPage = () => {
  const { pageState, setPageState } = useAppState();

  const handleMessageChange = (value: string) => {
    setPageState(PAGE_KEY, 'message', value);
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="card-title">연락처 페이지</h1>
        <p>문의사항이 있으시면 아래에 메시지를 남겨주세요.</p>

        <div className="form-group">
          <label>메시지:</label>
          <textarea
            value={(pageState[PAGE_KEY]?.message as string) || ''}
            onChange={(e) => handleMessageChange(e.target.value)}
            rows={4}
            placeholder="문의 내용을 입력하세요..."
          />
        </div>

        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => alert('메시지가 전송되었습니다!')}
          >
            전송
          </button>
        </div>

        <div className="mt-20">
          <p>입력된 메시지: <strong>{String(pageState[PAGE_KEY]?.message || '없음')}</strong></p>
        </div>
      </div>
    </div>
  );
};