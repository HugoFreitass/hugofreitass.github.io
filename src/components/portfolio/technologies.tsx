"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Code2, Server } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/ui/reveal";
import { technologyGroups } from "@/data/portfolio";

const groupIcons = [Code2, Server, BrainCircuit] as const;

export function Technologies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeGroup = technologyGroups[activeIndex];
  const ActiveIcon = groupIcons[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const previousKeys = ["ArrowLeft", "ArrowUp"];
    const nextKeys = ["ArrowRight", "ArrowDown"];

    if (!previousKeys.includes(event.key) && !nextKeys.includes(event.key)) return;

    event.preventDefault();
    const direction = previousKeys.includes(event.key) ? -1 : 1;
    const nextIndex = (index + direction + technologyGroups.length) % technologyGroups.length;
    setActiveIndex(nextIndex);
    document.getElementById(`stack-tab-${nextIndex}`)?.focus();
  };

  return (
    <div id="tecnologias" className="projects-stack-anchor">
      <Reveal className="tech-explorer">
        <div className="tech-explorer__tabs" role="tablist" aria-label="Áreas da stack tecnológica">
          <p>STACK APLICADA AOS PROJETOS</p>
          {technologyGroups.map((group, index) => {
            const Icon = groupIcons[index];
            const isActive = activeIndex === index;

            return (
              <button
                id={`stack-tab-${index}`}
                className={isActive ? "is-active" : ""}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="stack-panel"
                tabIndex={isActive ? 0 : -1}
                key={group.label}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <Icon aria-hidden="true" />
                <span>{group.label}</span>
                <small>{group.index}</small>
              </button>
            );
          })}
        </div>

        <div
          id="stack-panel"
          className="tech-explorer__panel"
          role="tabpanel"
          aria-labelledby={`stack-tab-${activeIndex}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="tech-explorer__content"
              key={activeGroup.label}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="tech-explorer__topline">
                <span>CAMADA ATIVA</span>
                <ActiveIcon aria-hidden="true" />
              </div>
              <h3>{activeGroup.label}</h3>
              <p>{activeGroup.description}</p>
              <ul aria-label={`Tecnologias de ${activeGroup.label}`}>
                {activeGroup.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <span className="tech-explorer__watermark" aria-hidden="true">
                {activeGroup.index}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  );
}
