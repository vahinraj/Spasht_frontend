import { useState, useEffect } from 'react'
import ModuleCard from '../components/ModuleCard'
import ModuleDetail from '../components/ModuleDetail'
import { useLanguage } from '../context/LanguageContext'
import { getLabel } from '../constants/localization';

// Translation data for module titles and descriptions
const moduleTranslations = {
  en: {
    m1: { title: 'Safety Procedures', description: 'Learn essential on-site safety protocols and emergency responses.' },
    m2: { title: 'Customer Service', description: 'Best practices for interacting with customers in local languages.' },
    m3: { title: 'Equipment Handling', description: 'Step-by-step guides for operating and maintaining equipment.' },
    m4: { title: 'Data Privacy', description: 'Understand data protection and privacy in the workplace.' },
  },
  hi: {
    m1: { title: 'सुरक्षा प्रक्रियाएं', description: 'साइट पर आवश्यक सुरक्षा प्रोटोकॉल और आपातकालीन प्रतिक्रिया सीखें।' },
    m2: { title: 'ग्राहक सेवा', description: 'स्थानीय भाषाओं में ग्राहकों के साथ बातचीत के लिए सर्वोत्तम प्रथाएं।' },
    m3: { title: 'उपकरण संचालन', description: 'उपकरण संचालन और रखरखाव के लिए चरण-दर-चरण गाइड।' },
    m4: { title: 'डेटा गोपनीयता', description: 'कार्यस्थल में डेटा सुरक्षा और गोपनीयता को समझें।' },
  },
  te: {
    m1: { title: 'భద్రత విధానాలు', description: 'సైట్ వద్ద అవసరమైన భద్రత ప్రోటోకాలు మరియు అత్యవసర ప్రతిక్రియ నేర్చుకోండి.' },
    m2: { title: 'కస్టమర్ సర్వీస్', description: 'స్థానిక భాషలలో ఎ గ్రాహకులతో సంభాషణ కోసం సర్వోత్తమ పద్ధతులు.' },
    m3: { title: 'సాధన నిర్వహణ', description: 'సాధనాలను నిర్వహించడం మరియు నిర్వహించడం కోసం దశ-దర-దశ మార్గదర్శకాలు.' },
    m4: { title: 'డేటా గోపనీయత', description: 'కార్యస్థలంలో డేటా సంరక్షణ మరియు గోపనీయతను అర్థం చేసుకోండి.' },
  },
};

interface Module {
  id: string;
  title: string;
  description: string;
  progress: number;
}

const baseModules = [
  { id: 'm1', progress: 45 },
  { id: 'm2', progress: 0 },
  { id: 'm3', progress: 100 },
  { id: 'm4', progress: 12 },
]

export default function Modules() {
  const { selectedLanguage } = useLanguage()
  const [selected, setSelected] = useState<string | null>(null)
  const [modules, setModules] = useState<Module[]>([])
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Simulate API call that would include language parameter
  useEffect(() => {
    setIsTransitioning(true)

    // Simulate network delay
    const timer = setTimeout(() => {
      const translations = moduleTranslations[selectedLanguage]
      const updatedModules = baseModules.map((mod) => ({
        ...mod,
        title: translations[mod.id as keyof typeof translations].title,
        description: translations[mod.id as keyof typeof translations].description,
      }))
      setModules(updatedModules)

      // In a real app, this would be:
      // const response = await fetch(`/api/modules?lang=${selectedLanguage}`)
      // const data = await response.json()
      // setModules(data)

      setIsTransitioning(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [selectedLanguage])

  if (selected && modules.length > 0) {
    const mod = modules.find((m) => m.id === selected)!
    return <ModuleDetail module={mod} onBack={() => setSelected(null)} />
  }

  return (
    <main className="p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">{getLabel('emp_modules_header', selectedLanguage)}</h1>
        <p className="text-sm text-muted-foreground">{getLabel('emp_modules_desc', selectedLanguage)}</p>
      </header>

      <section
        className={`grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-300 ${isTransitioning ? 'blur-sm opacity-50' : 'blur-none opacity-100'
          }`}
      >
        {modules.map((m) => (
          <div key={m.id} className="min-h-max">
            <ModuleCard module={m} onOpen={() => setSelected(m.id)} />
          </div>
        ))}
      </section>
    </main>
  )
}
