import { useState, useEffect } from "react";
import s from "./dynamicText.module.css";

type DynamicTextProps = {
  textsList: string[];
  speed?: number;
  cursorSpeed?: number;
};

export default function DynamicText({ textsList, speed = 100, cursorSpeed = 500 }: DynamicTextProps) {
  const [dynamicText, setDynamicText] = useState("");
  const [isCursorVisible, setCursorVisibility] = useState(false);
  const [loopState, setLoopState] = useState<"typing" | "deleting" | "pause">("typing");
  const [currentText, setCurrentText] = useState(0);
  const [currentLetter, setCurrentLetter] = useState(0);

  useEffect(() => {
    switch (loopState) {
      case "typing":
        setTimeout(() => {
          if (currentLetter >= textsList[currentText].length) {
            setLoopState("pause");
            return;
          }
          setDynamicText((prev) => prev + textsList[currentText][currentLetter]);
          setCurrentLetter((prev) => prev + 1);
        }, speed);
        break;
      case "deleting":
        setTimeout(() => {
          if (currentLetter <= 0) {
            setLoopState("typing");
            setCurrentText(() => (currentText + 1) % textsList.length);
            return;
          }
          setDynamicText((prev) => prev.slice(0, -1));
          setCurrentLetter((prev) => prev - 1);
        }, speed / 2);
        break;
      case "pause":
        setTimeout(() => {
          setLoopState("deleting");
        }, 1000);
    }
  }, [dynamicText, loopState]);

  useEffect(() => {
    setTimeout(() => {
      setCursorVisibility((prev) => !prev);
    }, cursorSpeed);
  }, [isCursorVisible]);

  return (
    <>
      <span className={s.dynamicText}>{dynamicText}</span>
      <span className={s.cursor}>{isCursorVisible ? "|" : " "}</span>
    </>
  );
}
