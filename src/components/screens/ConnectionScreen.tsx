import { forwardRef, useState, type HTMLAttributes } from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappTitle } from '@/components/ui/LibappTitle';
import { LibappHeader } from '@/components/ui/LibappHeader';
import { LibappInput } from '@/components/ui/LibappInput';
import { LibappFieldInfo } from '@/components/ui/LibappFieldInfo';
import { LibappButton } from '@/components/ui/LibappButton';
import { LibappButtonLink } from '@/components/ui/LibappButtonLink';
import { LibappHomeIndicator } from '@/components/ui/LibappHomeIndicator';
import { StatusFrame, Switch } from './Gaps';
import { z } from 'zod';

const identifierSchema = z.string().regex(/^[0-9]{8}$/);

const KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['0', '']];

export interface ConnectionScreenProps extends HTMLAttributes<HTMLDivElement> {
  onSuccess: () => void;
  /** Preview scenario seed; remount the screen to replay a case. */
  initialState?: { identifier: string; error: string; notice: boolean };
}

/** Preview-only identifier step; validating a filled identifier opens the home mockup without any real session. */
export const ConnectionScreen = forwardRef<HTMLDivElement, ConnectionScreenProps>(function ConnectionScreen({ onSuccess, initialState, className = '', ...props }, ref) {
  const [identifier, setIdentifier] = useState(initialState?.identifier ?? '');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState(initialState?.error ?? '');
  const [notice, setNotice] = useState(initialState?.notice ?? false);
  const isValid = identifierSchema.safeParse(identifier).success;
  const update = (value: string) => { setIdentifier(value.replace(/\D/g, '').slice(0, 8)); setError(''); };
  const validate = () => {
    if (!identifierSchema.safeParse(identifier).success) { setError('Votre identifiant doit comporter exactement 8 chiffres.'); return; }
    onSuccess();
  };
  return (
    <div ref={ref} {...props} className={`connection-screen ${className}`}>
      <LibappHeader variant="preconnection" />
      <>
        <form className="connection-form" onSubmit={(event) => { event.preventDefault(); validate(); }}>
          <LibappTitle title="Quel est votre identifiant ?" size="H1" className="connection-heading" />
          <StatusFrame status="to-verify" name="Input" layout="outline">
            <div data-inspect="identifier">
            <LibappInput label="Quel est votre identifiant ?" labelPresentation="hidden" inputMode="numeric" autoComplete="off" maxLength={8} value={identifier} onChange={update} placeholder="" state={error ? 'Error' : isValid ? 'Valid' : 'Default'} {...(error ? { errorMessage: error } : {})} />
            </div>
          </StatusFrame>
          <div className="connection-remember" data-inspect="remember">
            <Switch label="Se souvenir de moi" checked={remember} onChange={setRemember} platform="ios" />
            <div className="connection-info" data-inspect="info"><LibappFieldInfo label="Se souvenir de moi">Votre choix reste uniquement dans cette démonstration. Aucun identifiant n’est enregistré.</LibappFieldInfo></div>
          </div>
          <div className="connection-actions">
            <LibappButton type="submit" aria-label="Valider" data-inspect="validate">Valider</LibappButton>
            <LibappButtonLink label="Identifiant oublié" aria-label="Identifiant oublié" data-inspect="forgotten" onClick={() => setNotice(!notice)} />
            {notice && <p role="status" className="connection-notice">La récupération de l’identifiant n’est pas disponible dans ce prototype.</p>}
          </div>
        </form>
        <div className="connection-keyboard" data-inspect="keyboard" role="group" aria-label="Clavier numérique de démonstration">
          <div className="connection-keys">
            {KEYS.map(([digit, letters]) => <button key={digit} type="button" aria-label={`Chiffre ${digit}`} className={`connection-key ${digit === '0' ? 'connection-zero' : ''}`} onClick={() => update(identifier + digit)}><span>{digit}</span>{letters && <small>{letters}</small>}</button>)}
            <button type="button" aria-label="Effacer le dernier chiffre" className="connection-delete" onClick={() => update(identifier.slice(0, -1))}><AppIcon name="backspace" size={24} /></button>
          </div>
          <LibappHomeIndicator />
        </div>
      </>
    </div>
  );
});