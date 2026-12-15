/* 文の中の【要確認：…】を、ひと目で分かる黄色い印にして出す。
   決まっていない所が本番で紛れないようにするため。
   lib/hub.ts の文字列をそのまま渡せばよい。 */

const PATTERN = /(【要確認：[^】]*】)/g;

export function TbdText({ text }: { text: string }) {
  const parts = text.split(PATTERN);
  return (
    <>
      {parts.map((part, i) =>
        PATTERN.test(part) ? (
          <mark
            key={i}
            className="mx-0.5 rounded bg-yellow-200 px-1 py-0.5 text-[0.85em] font-bold text-charcoal"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
