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
import { SecretcodeDemo } from './SecretcodeDemo';

const KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['0', '']];

export interface ConnectionScreenProps extends HTMLAttributes<HTMLDivElement> {
  onSuccess: () => void;
}

/** Preview-only identifier step; never creates or persists a real session. */
export const ConnectionScreen = forwardRef<HTMLDivElement, ConnectionScreenProps>(function ConnectionScreen({ onSuccess, className = '', ...props }, ref) {
  const [identifier, setIdentifier] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(false);
  const [step, setStep] = useState<'identifier' | 'secret'>('identifier');
  const update = (value: string) => { setIdentifier(value.replace(/\D/g, '')); setError(''); };
  const validate = () => {
    if (!identifier) { setError('Saisissez votre identifiant.'); return; }
    setStep('secret');
  };
  return (
    <div ref={ref} {...props} className={`connection-screen ${className}`}>
      <LibappHeader variant="preconnection" />
      {step === 'identifier' ? <>
        <form className="connection-form" onSubmit={(event) => { event.preventDefault(); validate(); }}>
          <LibappTitle title="Quel est votre identifiant ?" size="H1" className="connection-heading" />
          <StatusFrame status="to-verify" name="Input" layout="outline">
            <LibappInput label="Quel est votre identifiant ?" labelPresentation="hidden" inputMode="numeric" autoComplete="off" value={identifier} onChange={update} placeholder="" state={error ? 'Error' : 'Default'} {...(error ? { errorMessage: error } : {})} />
          </StatusFrame>
          <div className="connection-remember">
            <Switch label="Se souvenir de moi" checked={remember} onChange={setRemember} platform="ios" />
            <div className="connection-info"><LibappFieldInfo label="Se souvenir de moi">Votre choix reste uniquement dans cette démonstration. Aucun identifiant n’est enregistré.</LibappFieldInfo></div>
          </div>
          <div className="connection-actions">
            <LibappButton type="submit">Valider</LibappButton>
            <LibappButtonLink label="Identifiant oublié" onClick={() => setNotice(!notice)} />
            {notice && <p role="status" className="connection-notice">La récupération de l’identifiant n’est pas disponible dans ce prototype.</p>}
          </div>
        </form>
        <div className="connection-keyboard" role="group" aria-label="Clavier numérique de démonstration">
          <div className="connection-keys">
            {KEYS.map(([digit, letters]) => <button key={digit} type="button" aria-label={`Chiffre ${digit}`} className={`connection-key ${digit === '0' ? 'connection-zero' : ''}`} onClick={() => update(identifier + digit)}><span>{digit}</span>{letters && <small>{letters}</small>}</button>)}
            <button type="button" aria-label="Effacer le dernier chiffre" className="connection-delete" onClick={() => update(identifier.slice(0, -1))}><AppIcon name="backspace" size={24} /></button>
          </div>
          <LibappHomeIndicator />
        </div>
      </> : <>
        <div className="connection-secret">
          <LibappTitle title="Saisissez votre code secret" size="H1" />
          <SecretcodeDemo onSuccess={onSuccess} />
          <LibappButtonLink label="Modifier l’identifiant" onClick={() => setStep('identifier')} />
          <p className="connection-notice">Code de démonstration : 123456</p>
        </div>
        <LibappHomeIndicator />
      </>}
    </div>
  );
});