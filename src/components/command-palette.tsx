"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useTheme } from "next-themes";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Copy,
  CornerDownLeft,
  Download,
  FolderKanban,
  GraduationCap,
  Mail,
  MessageSquare,
  Moon,
  Search,
  Smartphone,
  Sun,
  User,
  type LucideIcon,
} from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { profile, projects } from "@/content/portfolio";

export const OPEN_PALETTE_EVENT = "portfolio:open-palette";

type Command = {
  id: string;
  group: "Navigate" | "Projects" | "Contact" | "Preferences";
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon | typeof Github;
  /** Keep the menu open after running (for copy and theme). */
  keepOpen?: boolean;
  run: () => void;
};

function goTo(hash: string) {
  const target = document.querySelector(hash);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", hash);
  }
}

function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function download(url: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = "";
  document.body.append(link);
  link.click();
  link.remove();
}

export function CommandPaletteTrigger({ className }: { className?: string }) {
  const shortcut = useSyncExternalStore(
    () => () => {},
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"),
    () => "Ctrl K",
  );
  return (
    <button
      type="button"
      className={className ?? "palette-trigger"}
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
      aria-label="Open command menu"
      aria-keyshortcuts="Control+K Meta+K"
    >
      <Search size={15} aria-hidden="true" />
      <span className="palette-trigger-text">Quick actions</span>
      <kbd>{shortcut}</kbd>
    </button>
  );
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const id = useId();

  const commands = useMemo<Command[]>(() => {
    const isDark = resolvedTheme === "dark";
    return [
      { id: "about", group: "Navigate", label: "About me", icon: User, run: () => goTo("#about") },
      {
        id: "experience",
        group: "Navigate",
        label: "Experience",
        keywords: "work history jobs microgenesis freelance",
        icon: BriefcaseBusiness,
        run: () => goTo("#experience"),
      },
      {
        id: "projects",
        group: "Navigate",
        label: "Featured projects",
        keywords: "work portfolio",
        icon: FolderKanban,
        run: () => goTo("#projects"),
      },
      {
        id: "skills",
        group: "Navigate",
        label: "Skills & tools",
        keywords: "stack tech languages",
        icon: Code2,
        run: () => goTo("#skills"),
      },
      {
        id: "education",
        group: "Navigate",
        label: "Education & certifications",
        keywords: "university degree certiport",
        icon: GraduationCap,
        run: () => goTo("#education"),
      },
      ...projects.flatMap<Command>((project) => [
        {
          id: `${project.id}-live`,
          group: "Projects",
          label: `Open ${project.name}`,
          hint: project.tagline,
          keywords: "live site demo website",
          icon: ArrowUpRight,
          run: () => {
            if (project.liveUrl) openExternal(project.liveUrl);
          },
        },
        ...(project.mobileOnRequest
          ? [
              {
                id: `${project.id}-mobile`,
                group: "Projects" as const,
                label: `Request ${project.name} mobile app`,
                keywords: "android ios apk",
                icon: Smartphone,
                run: () => goTo("#contact"),
              },
            ]
          : []),
      ]),
      {
        id: "copy-email",
        group: "Contact",
        label: "Copy email address",
        hint: profile.email,
        icon: Copy,
        run: () => {
          navigator.clipboard
            ?.writeText(profile.email)
            .then(() => setNotice(`Copied ${profile.email}`))
            .catch(() => setNotice("Copy failed. Use “Send an email” instead."));
        },
        keepOpen: true,
      },
      {
        id: "email",
        group: "Contact",
        label: "Send an email",
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: "message",
        group: "Contact",
        label: "Send a message",
        keywords: "contact form hire",
        icon: MessageSquare,
        run: () => goTo("#contact"),
      },
      {
        id: "resume",
        group: "Contact",
        label: "Download resume",
        keywords: "cv pdf",
        icon: Download,
        run: () => download(profile.resume),
      },
      {
        id: "linkedin",
        group: "Contact",
        label: "Open LinkedIn",
        icon: Linkedin,
        run: () => openExternal(profile.linkedin),
      },
      {
        id: "github",
        group: "Contact",
        label: "Open GitHub",
        hint: `@${profile.githubUsername}`,
        icon: Github,
        run: () => openExternal(profile.github),
      },
      {
        id: "theme",
        group: "Preferences",
        label: isDark ? "Switch to light mode" : "Switch to dark mode",
        keywords: "theme appearance color",
        icon: isDark ? Sun : Moon,
        run: () => {
          setTheme(isDark ? "light" : "dark");
        },
        keepOpen: true,
      },
    ];
  }, [resolvedTheme, setTheme]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return commands;
    return commands.filter((command) => {
      const text =
        `${command.label} ${command.hint ?? ""} ${command.keywords ?? ""} ${command.group}`.toLowerCase();
      return terms.every((term) => text.includes(term));
    });
  }, [commands, query]);

  const groups = useMemo(() => {
    const map = new Map<string, { command: Command; index: number }[]>();
    results.forEach((command, index) => {
      map.set(command.group, [...(map.get(command.group) ?? []), { command, index }]);
    });
    return [...map.entries()];
  }, [results]);

  const show = useCallback((value: boolean) => {
    setOpen(value);
    if (value) {
      setQuery("");
      setActive(0);
      setNotice("");
    }
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => {
          if (!value) {
            setQuery("");
            setActive(0);
            setNotice("");
          }
          return !value;
        });
      }
    };
    const onOpen = () => show(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, [show]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function execute(command: Command | undefined) {
    if (!command) return;
    if (command.keepOpen) {
      command.run();
      return;
    }
    // Close first so the dialog's scroll lock is released before scrolling or navigating.
    setOpen(false);
    window.setTimeout(command.run, 60);
  }

  function onInputKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (results.length ? (value + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => (results.length ? (value - 1 + results.length) % results.length : 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(Math.max(0, results.length - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      execute(results[active]);
    }
  }

  const listId = `${id}-list`;
  const optionId = (index: number) => `${id}-option-${index}`;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={show}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="palette-overlay" />
        <DialogPrimitive.Content
          className="palette"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            document.getElementById(`${id}-input`)?.focus();
          }}
        >
          <DialogPrimitive.Title className="sr-only">Command menu</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Search for a section, project, or action. Use the arrow keys to choose and Enter to run
            it.
          </DialogPrimitive.Description>
          <div className="palette-search">
            <Search size={18} aria-hidden="true" />
            <input
              id={`${id}-input`}
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={results.length ? optionId(active) : undefined}
              aria-label="Search commands"
              placeholder="Type a command or search…"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
                setNotice("");
              }}
              onKeyDown={onInputKey}
            />
            <kbd>Esc</kbd>
          </div>
          <div className="palette-list" id={listId} role="listbox" ref={listRef}>
            {groups.map(([group, items]) => (
              <div role="group" aria-labelledby={`${id}-${group}`} key={group}>
                <div className="palette-group" id={`${id}-${group}`} role="presentation">
                  {group}
                </div>
                {items.map(({ command, index }) => {
                  const Icon = command.icon;
                  return (
                    <div
                      key={command.id}
                      id={optionId(index)}
                      data-index={index}
                      role="option"
                      aria-selected={index === active}
                      className="palette-item"
                      onMouseMove={() => setActive(index)}
                      onClick={() => execute(command)}
                    >
                      <span className="palette-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="palette-label">{command.label}</span>
                      {command.hint && <span className="palette-hint">{command.hint}</span>}
                      <CornerDownLeft className="palette-enter" size={14} aria-hidden="true" />
                    </div>
                  );
                })}
              </div>
            ))}
            {!results.length && (
              <p className="palette-empty">
                No results for “{query}”. Try “resume”, “projects”, or “email”.
              </p>
            )}
          </div>
          <div className="palette-footer">
            <span className="palette-notice" role="status" aria-live="polite">
              {notice}
            </span>
            <span className="palette-keys" aria-hidden="true">
              <kbd>↑</kbd>
              <kbd>↓</kbd> to move <kbd>↵</kbd> to run
            </span>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
