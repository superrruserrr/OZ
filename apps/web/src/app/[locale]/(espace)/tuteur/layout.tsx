import type { ReactNode } from 'react';
import { EspaceShell } from '../../../../espace/espace-shell';

/**
 * Espace du tuteur (lot 1.7d, T1) : même coquille à rail que l'espace du joueur, entrées propres
 * au tuteur, avatar neutre (aucune lecture de son identité). Gardé par `proxy.ts` (ADR-010) ; l'API
 * refait ses contrôles à chaque appel. `/tuteur/invitation`, page publique, reste hors de ce groupe.
 */
export default function GuardianLayout({ children }: { children: ReactNode }) {
  return (
    <EspaceShell space="guardian" initials={null}>
      {children}
    </EspaceShell>
  );
}
