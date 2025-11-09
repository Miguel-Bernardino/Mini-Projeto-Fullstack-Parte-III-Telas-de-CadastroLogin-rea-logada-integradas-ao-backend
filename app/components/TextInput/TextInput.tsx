import React, { useState, useEffect, useId, useRef  } from "react";
import styles from '../../styles/TextInput/TextInput.module.css'
import { useMediaQuery } from "react-responsive";

type TextInputProps = {
  gap?: string | number;
  children?: React.ReactNode; 
  errTxt?: string;
  isPassword?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;


const TextInput: React.FC<TextInputProps> = ({ errTxt = "", children, gap, isPassword, ...props }) => {

  const [err, setErr] = useState<boolean>(false);

  const slashRef = useRef<SVGLineElement | null>(null);

  const [pressed, setPressed] = useState(!isPassword);
  const [inputType, setInputType] = useState("text");
  const [len, setLen] = useState(0);
  const uuid: string = useId();

  let color = "currentColor"

  const toggle = () => setPressed((prev) => !prev);

  useEffect(() => {
    if (slashRef.current) {
      const length = slashRef.current.getTotalLength();
      setLen(length);
    }
  }, []);

  useEffect(() => {
    setInputType(pressed ? "text" : "password");
  }, [pressed]);

  useEffect(() => {
    setErr(errTxt.trim() !== "");
  }, [errTxt]);


  return (
    <div className={`flex flex-col`} 
      style={{gap: `${gap}`,}}>

      <label htmlFor={uuid} className={styles["label-text"]}
        style={{
          color: err ? "hsl(0, 100%, 67%)" : "hsl(0, 1%, 44%)",
        }}>
          {children}
      </label>
      
      <div className={styles["input-text"]} style={{
            borderColor: err ? "hsl(0, 100%, 67%)" : "hsl(0, 0%, 86%)",
          }}>
        <input id={uuid} className="flex-grow w-full h-full outline-none rounded-[0.8vw]" 
          type={inputType} 
          onKeyDown={
            // 1. Condição inicial para ter o manipulador (apenas se for um campo de senha)
            isPassword ? (e) => {
              if(pressed) setInputType('text');
              else setInputType('password');
            } : undefined
          }
          {...props}
        />

        {
          isPassword ? ( 
            // O ELEMENTO <button> É O ITEM FLEX QUE DEFINE O ESPAÇO
            <button
              onClick={toggle}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? toggle() : null)}
              role="button"
              aria-pressed={pressed}
              aria-label="Mostrar ou ocultar senha"
              tabIndex={0}
              type="button" // Essencial para evitar o envio do formulário
              // CLASSE DE LAYOUT: flex-shrink-0 garante que ele não encolha. 
              // p-2 adiciona padding para ter uma área de clique confortável e visualmente integrada.
              className="flex-shrink-0 p-2 border-0" 
              style={{
                cursor: "pointer",
                userSelect: "none",
                outline: "none",
                // Opcional: Se a cor de fundo do seu input for clara, você pode remover qualquer 
                // fundo padrão do botão para garantir que ele se "funda" com o input.
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8"
                // Remove estilos de interação, pois o botão pai já os gerencia
                style={{ display: 'block' }} 
              >
                <style>{`
                  .eye {
                    fill: none;
                    stroke: ${color};
                    stroke-width: 1.5;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                  }
                  .pupil {
                    fill: ${color};
                    transition: transform 160ms ease;
                    transform-origin: center;
                  }
                  .slash {
                    stroke: ${color};
                    stroke-width: 1.8;
                    stroke-linecap: round;
                    transition: stroke-dashoffset 260ms ease;
                  }
                  .pressed .pupil {
                    transform: scale(0.9);
                  }
                `}</style>
                <g className={pressed ? "pressed" : ""}>
                  {/* Forma do olho */}
                  <path
                    className="eye"
                    d="M2 12s4.5-7 10-7 10 7 10 7-4.5 7-10 7S2 12 2 12z"
                  />
                  {/* Pupila */}
                  <circle className="pupil" cx="12" cy="12" r="3.2" />
                  {/* Linha (slash) */}
                  <line
                    ref={slashRef}
                    className="slash"
                    x1="4.5"
                    y1="19"
                    x2="19.5"
                    y2="4"
                    style={{
                      strokeDasharray: len,
                      strokeDashoffset: pressed ? 0 : len,
                    }}
                  />
                </g>
              </svg>
            </button>
          ) : null
        }
        
      </div>

      {
        errTxt != "" 
        ? <small className={styles["error-msg"]}><i>{errTxt}</i></small> 
          : <small className="text-[hsl(0,100%,100%)] select-none">ANY</small> //Isso Aqui é um Espacamento Invisivel
      }

    </div>
  );
};

export default TextInput;
