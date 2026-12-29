/** Parte un titular en letras para poder moverlas. Los lectores de pantalla leen el texto entero. */
export default function Letters({ text }: { text: string }) {
  const words = text.split(" ");
  const starts = words.map((_, index) => words.slice(0, index).join("").length);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((letter, position) => (
                <span
                  key={position}
                  data-letra
                  className="inline-block"
                  style={{ "--i": starts[index] + position } as React.CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
