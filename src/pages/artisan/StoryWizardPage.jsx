import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { TextInput } from '../../components/forms/TextInput/TextInput';
import { TextArea } from '../../components/forms/TextArea/TextArea';
import { Dropdown } from '../../components/forms/Dropdown/Dropdown';
import { FileUpload } from '../../components/forms/FileUpload/FileUpload';
import { Button } from '../../components/common/Button/Button';
import { Badge } from '../../components/common/Badge/Badge';
import { ROUTES } from '../../config/constants';
import { useNotification } from '../../context/NotificationContext';
import { BookOpen, Sparkles, Check, ArrowRight, ArrowLeft } from 'lucide-react';

export const StoryWizardPage = () => {
  const [step, setStep] = useState(1);
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  // Story Form State
  const [headline, setHeadline] = useState('Direct Heritage from the Maratha Royal Courts of Thanjavur');
  const [generation, setGeneration] = useState('4th Generation');
  const [narrative, setNarrative] = useState(
    'Patronized by the 16th-century Nayak and Maratha rulers of Thanjavur, this sacred art form uses pure 22k gold leaf that retains its radiant lustre across centuries without tarnishing.'
  );
  const [step1Title, setStep1Title] = useState('Jackwood Canvas & Cloth Preparation');
  const [step1Desc, setStep1Desc] = useState('Unbleached cotton cloth glued to seasoned jackwood board using natural tamarind paste.');
  const [step2Title, setStep2Title] = useState('Limestone Gesso Relief Embossing');
  const [step2Desc, setStep2Desc] = useState('Hand-carved limestone and gum paste applied to build 3D embossed ornamentation.');
  const [step3Title, setStep3Title] = useState('22k Gold Leaf Gilding & Gem Inlay');
  const [step3Desc, setStep3Desc] = useState('Pure 22-karat gold foil burnished over embossed relief with unpolished Jaipur gemstones.');

  const handleFinish = (e) => {
    e.preventDefault();
    addNotification('Heritage Lineage Story published to your Master Artisan profile!', 'success');
    navigate(ROUTES.ARTISAN_DASHBOARD);
  };

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-warm)' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        <SectionHeader
          subtitle="Flagship Storytelling Studio"
          title="Heritage Lineage Story Wizard"
          description="Document your family’s generational craftsmanship, royal court origin, and step-by-step techniques."
        />

        {/* Wizard Progress Steps */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'var(--space-8)',
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-4)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
        }}>
          {[
            { num: 1, title: 'Craft Origin' },
            { num: 2, title: 'Lineage Heritage' },
            { num: 3, title: 'Making Process' },
            { num: 4, title: 'Media & Preview' },
          ].map((s) => (
            <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: step >= s.num ? 1 : 0.4 }}>
              <span style={{
                width: '28px', height: '28px', borderRadius: '50%',
                backgroundColor: step >= s.num ? 'var(--color-primary-dark)' : 'var(--color-border)',
                color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'var(--font-xs)', fontWeight: 'bold'
              }}>
                {step > s.num ? <Check size={16} /> : s.num}
              </span>
              <span style={{ fontSize: 'var(--font-xs)', fontWeight: step === s.num ? 'bold' : 'medium', color: 'var(--color-primary-dark)' }}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Form Wizard Box */}
        <div style={{
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-8) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border-gold)',
          boxShadow: 'var(--shadow-md)',
        }}>
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <Badge variant="gold">Step 1 of 4: Craft Origin & Royal Lineage</Badge>
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                Historical Origin & Royal Court History
              </h3>
              <TextInput
                label="Story Headline"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. Direct Heritage from the Maratha Royal Courts of Thanjavur"
                required
              />
              <TextArea
                label="Craft Origin Narrative"
                value={narrative}
                onChange={(e) => setNarrative(e.target.value)}
                rows={5}
                placeholder="Describe how your craft originated, royal patronages (Chola/Nayak/Maratha), and sacred temple traditions..."
              />
              <Button variant="primary" size="lg" onClick={() => setStep(2)} rightIcon={<ArrowRight size={18} />}>
                Continue to Lineage Heritage
              </Button>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <Badge variant="gold">Step 2 of 4: Family Generation & Mentorship</Badge>
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                Generational Heritage Details
              </h3>
              <Dropdown
                label="Lineage Generation"
                value={generation}
                onChange={(e) => setGeneration(e.target.value)}
                options={[
                  { value: '3rd Generation', label: '3rd Generation Sthapathi / Weaver' },
                  { value: '4th Generation', label: '4th Generation Sthapathi / Weaver' },
                  { value: '5th Generation', label: '5th Generation Sthapathi / Weaver' },
                  { value: '6th Generation', label: '6th Generation Sthapathi / Weaver' },
                  { value: '7th Generation', label: '7th Generation Lineage Master' },
                ]}
              />
              <TextArea
                label="Mentor & Master Ancestor Notes"
                placeholder="Detail the names of master grandfathers, guru apprenticeships, and inherited studio secrets..."
                rows={4}
              />
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button variant="outline" size="lg" onClick={() => setStep(1)} leftIcon={<ArrowLeft size={18} />}>
                  Back
                </Button>
                <Button variant="primary" size="lg" fullWidth onClick={() => setStep(3)} rightIcon={<ArrowRight size={18} />}>
                  Continue to Making Process
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <Badge variant="gold">Step 3 of 4: Step-by-Step Making Process</Badge>
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                Document 3 Core Techniques
              </h3>

              <div style={{ border: '1px solid var(--color-border)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
                <strong>Step 01 Technique</strong>
                <TextInput label="Title" value={step1Title} onChange={(e) => setStep1Title(e.target.value)} />
                <TextArea label="Description" value={step1Desc} onChange={(e) => setStep1Desc(e.target.value)} rows={2} />
              </div>

              <div style={{ border: '1px solid var(--color-border)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
                <strong>Step 02 Technique</strong>
                <TextInput label="Title" value={step2Title} onChange={(e) => setStep2Title(e.target.value)} />
                <TextArea label="Description" value={step2Desc} onChange={(e) => setStep2Desc(e.target.value)} rows={2} />
              </div>

              <div style={{ border: '1px solid var(--color-border)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
                <strong>Step 03 Technique</strong>
                <TextInput label="Title" value={step3Title} onChange={(e) => setStep3Title(e.target.value)} />
                <TextArea label="Description" value={step3Desc} onChange={(e) => setStep3Desc(e.target.value)} rows={2} />
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <Button variant="outline" size="lg" onClick={() => setStep(2)} leftIcon={<ArrowLeft size={18} />}>
                  Back
                </Button>
                <Button variant="primary" size="lg" fullWidth onClick={() => setStep(4)} rightIcon={<ArrowRight size={18} />}>
                  Continue to Media & Final Review
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleFinish} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <Badge variant="gold">Step 4 of 4: Studio Media & Final Review</Badge>
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                Upload Workshop Media & Publish
              </h3>

              <FileUpload label="Upload Studio Craft Video or Lineage Photos" />

              <div style={{ backgroundColor: 'var(--color-bg-warm)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-gold)' }}>
                <strong style={{ color: 'var(--color-primary-dark)', display: 'block', marginBottom: '0.25rem' }}>
                  Story Summary Preview:
                </strong>
                <h4 style={{ fontFamily: 'var(--font-family-display)', color: 'var(--color-primary-dark)' }}>{headline}</h4>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
                  {narrative}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                <Button variant="outline" size="lg" onClick={() => setStep(3)} leftIcon={<ArrowLeft size={18} />}>
                  Back
                </Button>
                <Button type="submit" variant="primary" size="lg" fullWidth leftIcon={<Sparkles size={18} />}>
                  Publish Heritage Lineage Story
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
