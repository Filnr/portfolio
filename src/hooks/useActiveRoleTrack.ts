import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ROLE_TRACKS, tracks, trackFromSlug, type RoleTrack } from '../data/resumeData';

const PARAM = 'trilha';
const STORAGE_KEY = 'fnr:trilha';
const DEFAULT_TRACK: RoleTrack = 'ai';

interface RoleTrackContextValue {
  track: RoleTrack;
  setTrack: (track: RoleTrack) => void;
  /** Avança para a próxima trilha (útil para atalhos de teclado) */
  cycleTrack: (direction?: 1 | -1) => void;
}

const RoleTrackContext = createContext<RoleTrackContextValue | null>(null);

function readInitialTrack(): RoleTrack {
  if (typeof window === 'undefined') return DEFAULT_TRACK;
  const fromUrl = trackFromSlug(new URLSearchParams(window.location.search).get(PARAM));
  if (fromUrl) return fromUrl;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (ROLE_TRACKS as readonly string[]).includes(stored)) return stored as RoleTrack;
  } catch {
    /* localStorage indisponível (modo privado) */
  }
  return DEFAULT_TRACK;
}

/**
 * Provider da trilha de estágio selecionada ('ai' | 'data' | 'backend').
 * Sincroniza com `?trilha=` na URL (link compartilhável por vaga) e localStorage.
 */
export function RoleTrackProvider({ children }: { children: ReactNode }) {
  const [track, setTrackState] = useState<RoleTrack>(readInitialTrack);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, tracks[track].slug);
    window.history.replaceState(window.history.state, '', url);
    try {
      window.localStorage.setItem(STORAGE_KEY, track);
    } catch {
      /* ignora */
    }
  }, [track]);

  const setTrack = useCallback((next: RoleTrack) => setTrackState(next), []);

  const cycleTrack = useCallback((direction: 1 | -1 = 1) => {
    setTrackState((current) => {
      const i = ROLE_TRACKS.indexOf(current);
      return ROLE_TRACKS[(i + direction + ROLE_TRACKS.length) % ROLE_TRACKS.length];
    });
  }, []);

  const value = useMemo(() => ({ track, setTrack, cycleTrack }), [track, setTrack, cycleTrack]);

  return createElement(RoleTrackContext.Provider, { value }, children);
}

/** Lê e altera a trilha de estágio ativa. */
export function useActiveRoleTrack() {
  const ctx = useContext(RoleTrackContext);
  if (!ctx) throw new Error('useActiveRoleTrack deve ser usado dentro de <RoleTrackProvider>.');
  return { ...ctx, profile: tracks[ctx.track] };
}
