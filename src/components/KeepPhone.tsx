/** 전화번호(055-541-5252)를 찾는 식. 하이픈에서 줄이 바뀌지 않게 감쌀 때 쓴다. */
const PHONE = /(\d{2,4}-\d{3,4}-\d{4})/

/**
 * 문장 속 전화번호가 「055-541-/5252」처럼 하이픈에서 끊기지 않게 한 덩어리로 묶는다.
 * 글자는 그대로라 검색봇·구조화 데이터가 읽는 문장은 바뀌지 않는다.
 */
export default function KeepPhone({ text }: { text: string }) {
  return (
    <>
      {text.split(PHONE).map((part, index) =>
        index % 2 === 1 ? <span className="nobr" key={index}>{part}</span> : part,
      )}
    </>
  )
}
