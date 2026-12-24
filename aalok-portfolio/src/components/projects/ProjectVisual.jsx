
import {
  FaCode,
  FaStore,
  FaCut,
  FaBrain,
  FaLaptopCode,
  FaBullhorn,
} from "react-icons/fa";

const visualConfig = {
  commerce: {
    icon: FaStore,
    label: "Digital Commerce",
    code: "VY-01",
  },
  salon: {
    icon: FaCut,
    label: "Smart Booking",
    code: "SS-02",
  },
  numerology: {
    icon: FaBrain,
    label: "AI Technology",
    code: "AI-03",
  },
  portfolio: {
    icon: FaLaptopCode,
    label: "Personal Portfolio",
    code: "PF-04",
  },
  marketing: {
    icon: FaBullhorn,
    label: "Digital Marketing",
    code: "MK-05",
  },
};

function ProjectVisual({ visual, image, title }) {
  const config = visualConfig[visual] || {
    icon: FaCode,
    label: "Web Development",
    code: "PROJECT",
  };

  const Icon = config.icon;

  return (
    <div className="group relative h-56 overflow-hidden border-b border-border bg-secondary">

      {/* Project Image */}
      {image && (
        <img
          src={image}
          alt={`${title || config.label} project preview`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {/* Fallback Visual */}
      {!image && (
        <div className="relative flex h-full flex-col items-center justify-center">
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-accent/10" />

          <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-accent/5 blur-3xl" />

          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/30 bg-background shadow-soft-blue">
            <Icon className="text-4xl text-accent" />
          </div>

          <span className="relative z-10 mt-4 text-sm font-semibold text-foreground">
            {config.label}
          </span>

          <span className="relative z-10 mt-2 text-[10px] tracking-[0.3em] text-muted">
            {config.code}
          </span>
        </div>
      )}

      {/* Project Label */}
      <span className="absolute left-5 top-5 z-10 rounded-md border border-white/10 bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
        Project Preview
      </span>
    </div>
  );
}

export default ProjectVisual;
