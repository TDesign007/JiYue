import {
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
  useEffect,
  useRef,
  useState,
} from "react";

const BACKGROUND_IMAGE =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_151236_784929aa-a992-4292-9938-1dd9b5296a29.png&w=1920&q=85";

type Project = {
  title: string;
  anchorX: number;
  anchorY: number;
  thumbnail: string;
  year: string;
  description: string;
};

const projects: Project[] = [
  {
    title: "La ou dort l'eau",
    anchorX: 42.75,
    anchorY: 48.5,
    thumbnail:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260606_153138_ef8b2e9b-3d18-4b75-8df7-5bc6f0f84fca.png&w=1920&q=85",
    year: "2026",
    description: "A quiet study of water, reflection, and the places that hold them.",
  },
  {
    title: "Champ Silencieux",
    anchorX: 26,
    anchorY: 29.5,
    thumbnail:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_092743_5be19a2a-e188-4bca-9ed6-74049aa3d83b.png&w=1920&q=85",
    year: "2026",
    description: "Fragments of open land suspended between movement and stillness.",
  },
  {
    title: "Lisiere",
    anchorX: 23.33,
    anchorY: 60.88,
    thumbnail:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260530_012333_aca09e65-227f-4185-a25f-85191cfac44d.png&w=1920&q=85",
    year: "2026",
    description: "Photographs made at the threshold between the known and the wild.",
  },
  {
    title: "Elan Brut",
    anchorX: 68,
    anchorY: 62.13,
    thumbnail:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260527_084631_63ecf071-0fd9-42e3-989a-144728ce8ddb.png&w=1920&q=85",
    year: "2026",
    description: "A tactile series about instinct, texture, and unguarded energy.",
  },
  {
    title: "Les Silences Miroirs",
    anchorX: 66.08,
    anchorY: 19.63,
    thumbnail:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260525_053312_b4d2b145-7bb2-4755-b7a0-79a8e81b1265.png&w=1920&q=85",
    year: "2026",
    description: "Mirrored moments and near-silences gathered across changing light.",
  },
  {
    title: "Revolte douce",
    anchorX: 73.92,
    anchorY: 40.75,
    thumbnail:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260512_012043_9764f2d0-5c6e-4faa-94a6-a8253df08c5e.png&w=1920&q=85",
    year: "2026",
    description: "A gentle resistance told through gestures, bodies, and soft color.",
  },
];

type DragSnapshot = {
  dragging: boolean;
  sx: number;
  sy: number;
  ox: number;
  oy: number;
  cx: number;
  cy: number;
};

function useDraggable() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragState = useRef<DragSnapshot>({
    dragging: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
    cx: 0,
    cy: 0,
  });
  const isDraggingRef = useRef(false);

  const beginDrag = (clientX: number, clientY: number) => {
    dragState.current = {
      dragging: true,
      sx: clientX,
      sy: clientY,
      ox: pos.x,
      oy: pos.y,
      cx: clientX,
      cy: clientY,
    };
    isDraggingRef.current = false;
  };

  const finishDrag = () => {
    dragState.current.dragging = false;
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
    requestAnimationFrame(() => {
      isDraggingRef.current = false;
    });
  };

  const moveDrag = (clientX: number, clientY: number) => {
    const state = dragState.current;
    if (!state.dragging) return;
    state.cx = clientX;
    state.cy = clientY;
    const dx = clientX - state.sx;
    const dy = clientY - state.sy;
    if (Math.hypot(dx, dy) >= 5) isDraggingRef.current = true;
    setPos({ x: state.ox + dx, y: state.oy + dy });
  };

  function onMouseMove(event: MouseEvent) {
    moveDrag(event.clientX, event.clientY);
  }

  function onMouseUp() {
    finishDrag();
  }

  function onTouchMove(event: TouchEvent) {
    const touch = event.touches[0];
    if (!touch) return;
    event.preventDefault();
    moveDrag(touch.clientX, touch.clientY);
  }

  function onTouchEnd() {
    finishDrag();
  }

  const onMouseDown = (event: ReactMouseEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    beginDrag(event.clientX, event.clientY);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const onTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    beginDrag(touch.clientX, touch.clientY);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
  };

  useEffect(
    () => () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    },
  );

  return { pos, onMouseDown, onTouchStart, isDraggingRef };
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const { pos, onMouseDown, onTouchStart, isDraggingRef } = useDraggable();

  return (
    <div
      data-project-card={project.title}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        if (!isDraggingRef.current) onOpen(project);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onOpen(project);
      }}
      style={{
        position: "absolute",
        left: `calc(${project.anchorX}% - 52px)`,
        top: `calc(${project.anchorY}% - 64px)`,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        zIndex: 2,
        cursor: isDraggingRef.current ? "grabbing" : "pointer",
        userSelect: "none",
        touchAction: "none",
        outline: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          padding: 12,
          borderRadius: 8,
          border: `2px solid ${hovered ? "rgba(255,255,255,0.2)" : "transparent"}`,
          background: hovered ? "rgba(0,0,0,0.16)" : "transparent",
          transition: "background 0.18s ease, border-color 0.18s ease",
          height: 108,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={project.thumbnail}
          alt=""
          draggable={false}
          style={{
            display: "block",
            width: 80,
            height: "auto",
            maxHeight: 80,
            objectFit: "cover",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0px 1px 6px 0px rgba(0,0,0,0.08)",
          }}
        />
      </div>
      <div
        style={{
          background: hovered ? "rgb(0,102,221)" : "transparent",
          padding: hovered ? "4px 8px" : "4px 0",
          borderRadius: 4,
          transition: "background 0.18s ease, padding 0.18s ease",
          minHeight: 30,
          display: "flex",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Inter',sans-serif",
            fontWeight: 400,
            fontSize: 16,
            lineHeight: "1.4em",
            letterSpacing: "-0.04em",
            color: "rgb(247,247,247)",
            whiteSpace: "nowrap",
            textShadow: "0 1px 5px rgba(0,0,0,0.35)",
          }}
        >
          {project.title}
        </span>
      </div>
    </div>
  );
}

function useCompactViewport() {
  const [compact, setCompact] = useState(() => window.innerWidth < 700);

  useEffect(() => {
    const update = () => setCompact(window.innerWidth < 700);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return compact;
}

function WindowShell({
  title,
  wide = false,
  onClose,
  children,
}: {
  title: string;
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const [entered, setEntered] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const compact = useCompactViewport();
  const windowDrag = useRef({ active: false, sx: 0, sy: 0, ox: 0, oy: 0 });

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const onMove = (event: MouseEvent) => {
    const state = windowDrag.current;
    if (!state.active) return;
    setOffset({
      x: state.ox + event.clientX - state.sx,
      y: state.oy + event.clientY - state.sy,
    });
  };

  const onUp = () => {
    windowDrag.current.active = false;
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
  };

  const beginWindowDrag = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    windowDrag.current = {
      active: true,
      sx: event.clientX,
      sy: event.clientY,
      ox: offset.x,
      oy: offset.y,
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  useEffect(
    () => () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    },
  );

  const trafficLights = ["rgb(253,93,92)", "rgb(250,201,0)", "rgb(52,199,90)"];

  return (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        pointerEvents: "none",
        padding: compact ? 12 : 24,
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          width: compact ? "calc(100vw - 24px)" : wide ? "70vw" : "60vw",
          maxWidth: wide ? 840 : 720,
          maxHeight: compact ? "82vh" : "70vh",
          borderRadius: 24,
          background: "white",
          boxShadow: "0 32px 80px rgba(0,0,0,0.28)",
          pointerEvents: "all",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${entered ? 1 : 0.8})`,
          opacity: entered ? 1 : 0,
          transition:
            "transform 0.4s cubic-bezier(0.34,1.28,0.64,1), opacity 0.3s ease",
        }}
      >
        <div
          onMouseDown={beginWindowDrag}
          style={{
            position: "relative",
            flex: "0 0 40px",
            height: 40,
            padding: "0 16px",
            borderBottom: "1px solid rgb(229,229,234)",
            cursor: "grab",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", gap: 8, position: "relative", zIndex: 1 }}>
            {trafficLights.map((color) => (
              <button
                key={color}
                type="button"
                aria-label="Close window"
                onMouseDown={(event) => event.stopPropagation()}
                onClick={onClose}
                style={{
                  width: 12,
                  height: 12,
                  padding: 0,
                  border: 0,
                  borderRadius: "50%",
                  background: color,
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 76px",
              fontFamily: "'Inter',sans-serif",
              fontWeight: 400,
              fontSize: 16,
              color: "rgb(134,134,139)",
              letterSpacing: "-0.04em",
              pointerEvents: "none",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {title}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            padding: 16,
            gap: 16,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {children}
        </div>
      </section>
    </div>
  );
}

function ProjectWindow({ project, onClose }: { project: Project; onClose: () => void }) {
  const compact = useCompactViewport();

  return (
    <WindowShell title={project.title} wide onClose={onClose}>
      <img
        src={project.thumbnail}
        alt={project.title}
        style={{
          display: "block",
          width: "100%",
          maxHeight: compact ? 360 : 520,
          objectFit: "cover",
          borderRadius: 12,
          background: "rgb(242,242,247)",
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: compact ? "1fr" : "120px 1fr",
          gap: compact ? 8 : 24,
          padding: compact ? "4px 2px 8px" : "8px 4px 12px",
        }}
      >
        <span style={{ fontSize: 13, color: "rgb(134,134,139)", fontWeight: 500 }}>
          {project.year}
        </span>
        <p
          style={{
            margin: 0,
            fontSize: compact ? 18 : 22,
            lineHeight: 1.45,
            color: "rgb(28,28,30)",
            letterSpacing: "-0.04em",
          }}
        >
          {project.description}
        </p>
      </div>
    </WindowShell>
  );
}

function AboutWindow({ onClose }: { onClose: () => void }) {
  return (
    <WindowShell title="About Me" onClose={onClose}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 28,
          padding: "20px 12px 28px",
        }}
      >
        <p
          style={{
            margin: 0,
            maxWidth: 560,
            fontFamily: "'Inter Display','Inter',sans-serif",
            fontWeight: 500,
            fontSize: 36,
            lineHeight: 1.08,
            color: "rgb(20,20,20)",
            letterSpacing: "-0.04em",
          }}
        >
          I photograph the quiet tension between people, land, and memory.
        </p>
        <div style={{ width: 48, height: 1, background: "rgb(20,20,20)" }} />
        <p
          style={{
            margin: 0,
            maxWidth: 540,
            fontSize: 16,
            lineHeight: 1.65,
            color: "rgb(72,72,74)",
            letterSpacing: "-0.02em",
          }}
        >
          Independent photographer based between Paris and the Atlantic coast. Available for
          editorial commissions, portraiture, and long-form documentary work.
        </p>
        <a
          href="mailto:studio@example.com"
          style={{
            width: "fit-content",
            color: "rgb(0,102,221)",
            fontSize: 15,
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          studio@example.com
        </a>
      </div>
    </WindowShell>
  );
}

function NotesWindow({ onClose }: { onClose: () => void }) {
  const notes = [
    ["24.06.26", "Field notes from the estuary", "Low tide at 05:42. Two rolls, heavy fog."],
    ["09.06.26", "Champ Silencieux", "The complete series is now available in the archive."],
    ["27.05.26", "Prints", "Small edition prints will return to the studio this autumn."],
  ];

  return (
    <WindowShell title="Notes" onClose={onClose}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {notes.map(([date, title, text], index) => (
          <article
            key={title}
            style={{
              display: "grid",
              gridTemplateColumns: "88px 1fr",
              gap: 12,
              padding: "18px 4px",
              borderBottom: index === notes.length - 1 ? 0 : "1px solid rgb(229,229,234)",
            }}
          >
            <span style={{ fontSize: 12, color: "rgb(134,134,139)", fontWeight: 500 }}>
              {date}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Inter Display','Inter',sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  letterSpacing: "-0.04em",
                }}
              >
                {title}
              </h2>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "rgb(99,99,102)" }}>
                {text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </WindowShell>
  );
}

type DockIconProps = {
  label: string;
  image: string;
  onClick: () => void;
};

function DockIcon({ label, image, onClick }: DockIconProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flex: "0 0 48px",
        width: 48,
        height: 48,
      }}
    >
      <div
        role="tooltip"
        style={{
          position: "absolute",
          bottom: "calc(100% + 12px)",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.15s ease",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <div
          style={{
            position: "relative",
            padding: "6px 12px",
            borderRadius: 64,
            background: "white",
            boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
            fontFamily: "'Inter',sans-serif",
            fontWeight: 500,
            fontSize: 12,
            lineHeight: 1.4,
            letterSpacing: "-0.04em",
            color: "black",
            whiteSpace: "nowrap",
          }}
        >
          {label}
          <span
            style={{
              position: "absolute",
              top: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "8px solid transparent",
              borderRight: "8px solid transparent",
              borderTop: "8px solid white",
            }}
          />
        </div>
      </div>
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        style={{
          width: 48,
          height: 48,
          padding: 0,
          border: 0,
          borderRadius: "28%",
          overflow: "hidden",
          cursor: "pointer",
          background: "rgba(255,255,255,0.18)",
          transform: hovered ? "scale(1.12)" : "scale(1)",
          transition: "transform 0.2s cubic-bezier(0.34,1.56,0.64,1)",
          boxShadow: "0 1px 5px rgba(0,0,0,0.12)",
        }}
      >
        <img
          src={image}
          alt=""
          draggable={false}
          style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }}
        />
      </button>
    </div>
  );
}

const dockItems = {
  about: {
    label: "About Me",
    image:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_151824_5f47765e-d133-4a38-b8bc-d968a07881a3.png&w=1920&q=85",
  },
  notes: {
    label: "Notes",
    image: "https://framerusercontent.com/images/4ar8CL6aUtjymV8jTsXrcPzXCM.svg",
  },
  instagram: {
    label: "Instagram",
    image: "https://framerusercontent.com/images/Q0Z0p8LOZhN2hJ2arLjEtkqQD0.png",
    href: "https://www.instagram.com/",
  },
  x: {
    label: "X",
    image: "https://framerusercontent.com/images/vjmmhizcqEgw5ZT5SNFQMpxD00.png",
    href: "https://www.x.com/",
  },
  behance: {
    label: "Behance",
    image: "https://framerusercontent.com/images/edJkRGfjqjPajyxmEgsUCKVgjE.png",
    href: "https://www.behance.com/",
  },
};

type OpenWindow = { type: "project"; project: Project } | { type: "about" } | { type: "notes" } | null;

function App() {
  const [openWindow, setOpenWindow] = useState<OpenWindow>(null);

  const openExternal = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const layerStyle: CSSProperties = { position: "absolute", inset: 0 };

  return (
    <main
      style={{
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        background: "white",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          ...layerStyle,
          backgroundImage: `url(${BACKGROUND_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          ...layerStyle,
          background: "linear-gradient(180deg, rgba(84,84,84,0) 0%, rgb(0,0,0) 100%)",
          opacity: 0.4,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          height: "47.375%",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 40%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 40%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {projects.map((project) => (
        <ProjectCard
          key={project.title}
          project={project}
          onOpen={(selectedProject) => setOpenWindow({ type: "project", project: selectedProject })}
        />
      ))}

      <nav
        aria-label="Portfolio links"
        style={{
          position: "absolute",
          bottom: 64,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 4,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: 12,
          borderRadius: 24,
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(5px)",
          WebkitBackdropFilter: "blur(5px)",
          boxShadow: "0 10px 36px rgba(0,0,0,0.12)",
        }}
      >
        <DockIcon
          label={dockItems.about.label}
          image={dockItems.about.image}
          onClick={() => setOpenWindow({ type: "about" })}
        />
        <DockIcon
          label={dockItems.notes.label}
          image={dockItems.notes.image}
          onClick={() => setOpenWindow({ type: "notes" })}
        />
        <div
          aria-hidden="true"
          style={{
            width: 1,
            height: 48,
            background: "rgba(255,255,255,0.2)",
            borderRadius: 64,
            flex: "0 0 1px",
          }}
        />
        <DockIcon
          label={dockItems.instagram.label}
          image={dockItems.instagram.image}
          onClick={() => openExternal(dockItems.instagram.href)}
        />
        <DockIcon
          label={dockItems.x.label}
          image={dockItems.x.image}
          onClick={() => openExternal(dockItems.x.href)}
        />
        <DockIcon
          label={dockItems.behance.label}
          image={dockItems.behance.image}
          onClick={() => openExternal(dockItems.behance.href)}
        />
      </nav>

      {openWindow?.type === "project" && (
        <ProjectWindow project={openWindow.project} onClose={() => setOpenWindow(null)} />
      )}
      {openWindow?.type === "about" && <AboutWindow onClose={() => setOpenWindow(null)} />}
      {openWindow?.type === "notes" && <NotesWindow onClose={() => setOpenWindow(null)} />}
    </main>
  );
}

export default App;
