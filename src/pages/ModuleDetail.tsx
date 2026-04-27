import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Play, Lock, CheckCircle2, Bot, Code, Cpu } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { curriculumLevels } from '../data/curriculum';

export default function ModuleDetail() {
  const { trackId, moduleId } = useParams();
  const { addXP, awardBadge, markModuleComplete, completedModules } = useGame();
  
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Game states
  const [answer, setAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const level = curriculumLevels.find(t => t.id === trackId);
  const moduleConfig = level?.modules[Number(moduleId)];
  
  const uniqueModuleId = `track-${trackId}-mod-${moduleId}`;
  const hasCompleted = completedModules.includes(uniqueModuleId);

  if (!level || !moduleConfig) return <div>Module not found</div>;

  const [justEarnedXP, setJustEarnedXP] = useState<number | null>(null);

  const checkTextAnswer = () => {
    if (answer.toLowerCase().includes('agent')) {
      setIsCorrect(true);
      if (!hasCompleted) {
        setJustEarnedXP(150);
        addXP(150);
        markModuleComplete(uniqueModuleId);
        awardBadge({ id: 'prompt-wizard', name: 'Prompt Wizard', description: 'Mastered basic prompt engineering.', icon: '🪄' });
      }
    } else {
      setIsCorrect(false);
    }
  };

  const checkOptionAnswer = (correctOption: string, badgeId: string, badgeName: string, icon: string, xpPoints: number) => {
    if (selectedOption === correctOption) {
      setIsCorrect(true);
      if (!hasCompleted) {
        setJustEarnedXP(xpPoints);
        addXP(xpPoints);
        markModuleComplete(uniqueModuleId);
        awardBadge({ id: badgeId, name: badgeName, description: 'Mastered a new digital skill.', icon });
      }
    } else {
      setIsCorrect(false);
    }
  };

  const renderVisualInfographic = () => {
    if (trackId === 'life-foundations') {
      if (moduleId === '1') {
        return (
          <div className="mb-8 p-6 bg-stone-50 border border-brand-line">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">Eisenhower Matrix Visual</h4>
            <div className="grid grid-cols-2 gap-4 h-48 select-none">
               <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="border-2 border-red-500 bg-red-50 p-4 flex flex-col justify-center items-center text-center">
                 <strong className="text-red-700">Urgent & Important</strong><span className="text-xs mt-1 text-red-600">DO IT NOW</span>
               </motion.div>
               <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.1 }} className="border-2 border-blue-500 bg-blue-50 p-4 flex flex-col justify-center items-center text-center">
                 <strong className="text-blue-700">Not Urgent & Important</strong><span className="text-xs mt-1 text-blue-600">SCHEDULE IT</span>
               </motion.div>
               <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }} className="border-2 border-green-500 bg-green-50 p-4 flex flex-col justify-center items-center text-center">
                 <strong className="text-green-700">Urgent & Not Important</strong><span className="text-xs mt-1 text-green-600">DELEGATE IT</span>
               </motion.div>
               <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} className="border-2 border-stone-300 bg-stone-100 p-4 flex flex-col justify-center items-center text-center">
                 <strong className="text-stone-500">Not Urgent & Not Important</strong><span className="text-xs mt-1 text-stone-500">DELETE IT</span>
               </motion.div>
            </div>
          </div>
        );
      }
    }
    if (trackId === 'financial-intelligence') {
      if (moduleId === '0') {
        return (
          <div className="mb-8 p-6 bg-stone-50 border border-brand-line overflow-hidden">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">Compound Interest Chart</h4>
            <div className="h-32 flex items-end gap-2 px-4 border-b-2 border-l-2 border-brand-ink pt-8">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <motion.div 
                  key={i}
                  className="flex-1 bg-brand-accent/80 border border-brand-accent rounded-t-sm relative group"
                  initial={{ height: "0%" }}
                  animate={{ height: `${Math.pow(1.3, i) * 10}%` }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                   <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">Year {i}</span>
                </motion.div>
              ))}
            </div>
          </div>
        );
      }
    }
    if (trackId === 'health-wellness') {
      if (moduleId === '1') {
        return (
          <div className="mb-8 p-6 bg-stone-50 border border-brand-line">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">Toxicity vs Nutrient Density</h4>
            <div className="flex gap-4 h-40 select-none items-end">
               <div className="w-1/2 flex flex-col justify-end gap-2 text-center h-full">
                 <motion.div initial={{ height: 0 }} animate={{ height: "90%" }} className="w-full bg-green-200 border-2 border-green-500 relative group flex items-end justify-center pb-2">
                    <span className="text-xs font-bold text-green-800 absolute top-2">90% Nutrients</span>
                 </motion.div>
                 <motion.div initial={{ height: 0 }} animate={{ height: "10%" }} className="w-full bg-red-200 border-2 border-red-500 relative group flex items-end justify-center pb-1">
                 </motion.div>
                 <span className="text-[10px] uppercase font-bold tracking-widest mt-2">Whole Foods</span>
               </div>
               <div className="w-1/2 flex flex-col justify-end gap-2 text-center h-full">
                 <motion.div initial={{ height: 0 }} animate={{ height: "10%" }} className="w-full bg-green-200 border-2 border-green-500 relative group flex items-end justify-center pb-1">
                 </motion.div>
                 <motion.div initial={{ height: 0 }} animate={{ height: "90%" }} className="w-full bg-red-200 border-2 border-red-500 relative group flex items-end justify-center pb-2">
                    <span className="text-xs font-bold text-red-800 absolute top-2">90% Fillers/Toxins</span>
                 </motion.div>
                 <span className="text-[10px] uppercase font-bold tracking-widest mt-2">Ultra-Processed</span>
               </div>
            </div>
            <p className="text-xs font-serif mt-6 opacity-80 text-center">Comparing macro-cellular impact of natural vs lab-engineered foods.</p>
          </div>
        );
      }
      if (moduleId === '2') {
        return (
          <div className="mb-8 p-6 bg-stone-50 border border-brand-line overflow-hidden">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">System Load: Environmental Filtration</h4>
            <div className="flex flex-col gap-4 relative">
               <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex justify-between items-center bg-white p-3 border border-brand-ink">
                 <span className="font-bold text-sm">Lungs (Air/Smoke/Pollution)</span>
                 <div className="w-1/2 bg-stone-200 h-2"><div className="bg-red-500 h-full w-[85%]"></div></div>
               </motion.div>
               <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="flex justify-between items-center bg-white p-3 border border-brand-ink">
                 <span className="font-bold text-sm">Liver (Microplastics/Chemicals)</span>
                 <div className="w-1/2 bg-stone-200 h-2"><div className="bg-red-500 h-full w-[95%] text-[8px] animate-pulse"></div></div>
               </motion.div>
               <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="flex justify-between items-center bg-white p-3 border border-brand-ink">
                 <span className="font-bold text-sm">Endocrine (Hormone Disruptors)</span>
                 <div className="w-1/2 bg-stone-200 h-2"><div className="bg-red-500 h-full w-[75%]"></div></div>
               </motion.div>
            </div>
          </div>
        );
      }
      if (moduleId === '3') {
        return (
          <div className="mb-8 p-6 bg-stone-50 border border-brand-line overflow-hidden">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">The Apothecary Matrix</h4>
            <div className="grid grid-cols-3 gap-2">
               <motion.div whileHover={{ scale: 1.05 }} className="border-2 border-brand-ink bg-white p-4 text-center cursor-help">
                  <span className="text-2xl block mb-2">🌿</span>
                  <span className="font-bold text-xs uppercase block">Ashwagandha</span>
                  <span className="text-[10px] opacity-80">Cortisol regulation</span>
               </motion.div>
               <motion.div whileHover={{ scale: 1.05 }} className="border-2 border-brand-ink bg-white p-4 text-center cursor-help">
                  <span className="text-2xl block mb-2">🫚</span>
                  <span className="font-bold text-xs uppercase block">Turmeric</span>
                  <span className="text-[10px] opacity-80">Anti-inflammatory</span>
               </motion.div>
               <motion.div whileHover={{ scale: 1.05 }} className="border-2 border-brand-ink bg-white p-4 text-center cursor-help">
                  <span className="text-2xl block mb-2">🍄</span>
                  <span className="font-bold text-xs uppercase block">Lion's Mane</span>
                  <span className="text-[10px] opacity-80">Neurogenesis</span>
               </motion.div>
            </div>
          </div>
        );
      }
      if (moduleId === '4') {
        return (
          <div className="mb-8 p-6 bg-stone-50 border border-brand-line overflow-hidden">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">Extraction Methods</h4>
            <div className="flex gap-4 h-32 select-none items-end">
               <div className="w-1/3 flex flex-col items-center">
                 <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }} className="w-16 h-16 rounded-full border-4 border-amber-200 bg-amber-100 flex items-center justify-center mb-2">
                   🍵
                 </motion.div>
                 <span className="font-bold text-xs">Infusion</span>
                 <span className="text-[10px] opacity-70">Water extract</span>
               </div>
               <div className="w-1/3 flex flex-col items-center">
                 <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: "linear" }} className="w-16 h-16 rounded-full border-4 border-red-800 bg-red-900 flex items-center justify-center mb-2 text-white">
                   🔥
                 </motion.div>
                 <span className="font-bold text-xs">Decoction</span>
                 <span className="text-[10px] opacity-70">Boiled roots</span>
               </div>
               <div className="w-1/3 flex flex-col items-center">
                 <motion.div className="w-16 h-16 rounded border-4 border-purple-800 bg-purple-200 flex items-center justify-center mb-2 relative overflow-hidden">
                   <div className="absolute inset-0 bg-purple-900 opacity-50 translate-y-1/2"></div>
                   ⚗️
                 </motion.div>
                 <span className="font-bold text-xs">Tincture</span>
                 <span className="text-[10px] opacity-70">Alcohol extract</span>
               </div>
            </div>
          </div>
        );
      }
    }
    return null;
  };

  const renderGameContent = () => {
    if (trackId === 'health-wellness') {
      if (moduleId === '0') {
         return (
           <div className="space-y-6">
             {renderVisualInfographic()}
             <p className="font-serif text-lg leading-relaxed">
               You are constantly feeling fatigued, anxious, and experiencing muscle cramps after long sessions of coding. You recognize these as biological check-engine lights. Which biological protocol should you initiate?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('caffeine'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'caffeine' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Caffeine + Sugar Loop</h4>
                 <p className="text-sm">Mask the exhaustion with highly processed stimulants.</p>
               </button>
               <button onClick={() => { setSelectedOption('mineral'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'mineral' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Magnesium + Ashwagandha</h4>
                 <p className="text-sm">Replenish electrolyte minerals for muscle/nerve function and adaptogens to regulate cortisol stress hormones.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('mineral', 'bio-mechanic', 'Bio Mechanic', '🌿', 150)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Apply Protocol
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Masking symptoms destroys the system over time. Providing the exact raw materials (minerals and herbs) allows the body to autonomously repair. (+150 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Incorrect. This ignores the biological warning signs and creates synthetic debt.</p>
                </motion.div>
             )}
           </div>
         );
      }

      if (moduleId === '1') {
         return (
           <div className="space-y-6">
             {renderVisualInfographic()}
             <p className="font-serif text-lg leading-relaxed">
               You are looking at the back of a pre-packaged cookie. It contains "Hydrogenated Soybean Oil" and "High Fructose Corn Syrup". How does the Hydrogenated Oil specifically impact your bio-machine?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('sugar'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'sugar' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Adrenal Sugar Spike</h4>
                 <p className="text-sm">It causes an immediate blood sugar overload leading to adrenal fatigue.</p>
               </button>
               <button onClick={() => { setSelectedOption('lipid'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'lipid' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Cellular & Arterial Strain</h4>
                 <p className="text-sm">It acts as a trans fat, stressing the liver to break it down and raising LDL cholesterol, creating chronic arterial inflammation.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('lipid', 'label-reader', 'Label Reader', '🔍', 200)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Analyze Ingredients
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Hydrogenated oils are artificial molecular structures (trans fats) that your body doesn't recognize as natural food, treating them effectively as toxins that clog biological pathways. (+200 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Incorrect! The sugar spike comes from the syrup, but what does the *hydrogenated oil* do? Try again.</p>
                </motion.div>
             )}
           </div>
         );
      }
      
      if (moduleId === '2') {
         return (
           <div className="space-y-6">
             {renderVisualInfographic()}
             <p className="font-serif text-lg leading-relaxed">
               Microplastics from packaged foods and harsh airborne pollutants from metropolitan smog enter your bloodstream. Which primary filtration organ takes the heaviest continuous damage attempting to process and clear these man-made synthetics out of your biological engine?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('liver'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'liver' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">The Liver</h4>
                 <p className="text-sm">The body's central detoxifier, chemically breaking down toxins and foreign agents from the blood.</p>
               </button>
               <button onClick={() => { setSelectedOption('pancreas'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'pancreas' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">The Pancreas</h4>
                 <p className="text-sm">The body's digestive hormone center that secretes insulin and enzymes.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('liver', 'bio-hacker', 'Bio-Hacker', '🧬', 300)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Run Diagnostics
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! The liver acts as your body's heavy-duty chemical filter. When overloaded with microplastics and pollution, it becomes inflamed and sluggish, impacting your entire metabolism. (+300 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Incorrect! The pancreas deals with digestive enzymes and blood sugar. Try the organ that acts as the primary chemical filter.</p>
                </motion.div>
             )}
           </div>
         );
      }

      if (moduleId === '3') {
         return (
           <div className="space-y-6">
             {renderVisualInfographic()}
             <p className="font-serif text-lg leading-relaxed">
               You are experiencing severe brain fog, high stress, and poor sleep cycles after a massive product launch. Which adaptogenic root would best regulate your cortisol (stress hormone) levels and help restore homeostasis without causing a crash?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('turmeric'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'turmeric' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Turmeric Root</h4>
                 <p className="text-sm">Excellent for deep cellular inflammation and joint recovery.</p>
               </button>
               <button onClick={() => { setSelectedOption('ashwagandha'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'ashwagandha' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Ashwagandha Root</h4>
                 <p className="text-sm">A potent adaptogen specifically known for blunting cortisol spikes and soothing the central nervous system.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('ashwagandha', 'root-master', 'Root Master', '🫚', 300)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Synthesize Remedy
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Ashwagandha is an adaptogen that dynamically responds to stress, lowering elevated cortisol so your body can enter a regenerative sleep cycle naturally. (+300 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Incorrect! Turmeric is great for inflammation, but evaluating your stress markers, you need a cortisol regulator like Ashwagandha.</p>
                </motion.div>
             )}
           </div>
         );
      }

      if (moduleId === '4') {
         return (
           <div className="space-y-6">
             {renderVisualInfographic()}
             <p className="font-serif text-lg leading-relaxed">
               You need to extract the active medicinal compounds from a tough, woody piece of Reishi mushroom and raw ginger root. A simple tea bag steep (infusion) won't penetrate the dense cell walls. Which extraction method should you use?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('decoction'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'decoction' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Decoction</h4>
                 <p className="text-sm">A slow, rolling boil over a long period to force the dense fibers to break down and release their compounds into the water.</p>
               </button>
               <button onClick={() => { setSelectedOption('infusion'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'infusion' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Standard Infusion</h4>
                 <p className="text-sm">Pouring boiling water over the material and letting it sit for 5-10 minutes like normal tea.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('decoction', 'alchemist', 'Master Alchemist', '⚗️', 400)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Begin Extraction
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Roots, barks, and woody mushrooms require a decoction (sustained boiling) because a simple infusion isn't strong enough to extract their potent bio-active materials. (+400 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Incorrect! Pouring water over bark won't do much. You need sustained heat to break down those dense cell walls.</p>
                </motion.div>
             )}
           </div>
         );
      }
    }

    if (trackId === 'community-sovereignty') {
      if (moduleId === '1') {
        return (
           <div className="space-y-6">
             <div className="mb-8 p-6 bg-stone-50 border border-brand-line">
               <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">Mapping the Oasis</h4>
               <div className="flex gap-4 items-center mb-2">
                 <div className="w-10 h-10 bg-green-200 border-2 border-green-600 flex items-center justify-center text-xl">🌱</div>
                 <div className="text-sm"><strong className="block">Urban Farms</strong> Local plots growing fresh produce right in the city.</div>
               </div>
               <div className="flex gap-4 items-center mb-2">
                 <div className="w-10 h-10 bg-blue-200 border-2 border-blue-600 flex items-center justify-center text-xl">🤝</div>
                 <div className="text-sm"><strong className="block">Food Co-ops</strong> Community-owned grocery stores focused on organic, low-markup goods.</div>
               </div>
               <div className="flex gap-4 items-center">
                 <div className="w-10 h-10 bg-amber-200 border-2 border-amber-600 flex items-center justify-center text-xl">👩🏾‍🌾</div>
                 <div className="text-sm"><strong className="block">Farmers Markets (EBT/SNAP)</strong> Many markets double EBT bucks for fresh produce.</div>
               </div>
             </div>
             <p className="font-serif text-lg leading-relaxed">
               Your neighborhood has no major grocery store, only fast food and liquor stores. What is the most proactive, community-based step to building long-term food sovereignty?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('delivery'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'delivery' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Rely on Delivery Apps</h4>
                 <p className="text-sm">Order from expensive organic stores miles away using UberEats.</p>
               </button>
               <button onClick={() => { setSelectedOption('coop'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'coop' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Join/Start a Co-op or Garden</h4>
                 <p className="text-sm">Pool resources with neighbors to buy wholesale staples or claim a vacant lot for raised beds.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('coop', 'sovereign-builder', 'Sovereign Builder', '🌍', 300)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Establish Root
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Food sovereignty means controlling the source of your food. Community gardens and co-ops keep dollars in the community and guarantee access to real nutrition. (+300 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Incorrect. This extracts wealth from the neighborhood and is unsustainable due to fees.</p>
                </motion.div>
             )}
           </div>
        );
      }
    }

    if (trackId === 'life-foundations') {
      if (moduleId === '1') {
         return (
           <div className="space-y-6">
             {renderVisualInfographic()}
             <p className="font-serif text-lg leading-relaxed">
               You have an API broken in production, but you also have a team meeting in 5 minutes about next quarter's roadmap. How do you prioritize based on the matrix above?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('meeting'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'meeting' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Go to the meeting</h4>
                 <p className="text-sm">Meeting is scheduled (Not Urgent, Important).</p>
               </button>
               <button onClick={() => { setSelectedOption('api'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'api' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Fix the API</h4>
                 <p className="text-sm">API is broken right now (Urgent & Important).</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('api', 'time-lord', 'Time Lord', '⏳', 150)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Lock Choice
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6 overflow-hidden">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! A broken production API is Urgent and Important. The meeting can be delayed or skipped. (+150 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Incorrect. Re-evaluate what is truly urgent right now.</p>
                </motion.div>
             )}
           </div>
         );
      }
    }

    if (trackId === 'financial-intelligence') {
      if (moduleId === '0') {
         return (
           <div className="space-y-6">
             {renderVisualInfographic()}
             <p className="font-serif text-lg leading-relaxed">
               You saved $1000. If you keep it under your mattress, inflation eats 3% a year. If you invest in a diversified index fund, it historically yields 7% a year compounding. What is the fundamental difference?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('linear'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'linear' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Risk Aversion</h4>
                 <p className="text-sm">The mattress is safer because $1000 will always visually look like $1000.</p>
               </button>
               <button onClick={() => { setSelectedOption('compound'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'compound' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Compound Magic</h4>
                 <p className="text-sm">The mattress loses purchasing power, while the index fund grows exponentially as interest earns interest.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('compound', 'wealth-seed', 'Wealth Seed', '🌱', 250)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Invest Now
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Compounding growth outpaces inflation, preserving your purchasing power over time. (+250 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Wait, $1000 today won't buy the same things in 10 years. Try again.</p>
                </motion.div>
             )}
           </div>
         );
      }
    }

    if (trackId === 'business-dev') {
      if (moduleId === '1') {
         return (
           <div className="space-y-6">
             <div className="mb-8 p-6 bg-stone-50 border border-brand-line">
                <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">Business Cash Flow</h4>
                <div className="flex gap-4 h-32 select-none items-end">
                   <motion.div initial={{ height: 0 }} animate={{ height: "40%" }} className="w-1/3 bg-red-400 relative border border-red-500">
                     <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold">Costs</span>
                   </motion.div>
                   <motion.div initial={{ height: 0 }} animate={{ height: "70%" }} className="w-1/3 bg-blue-400 relative border border-blue-500">
                     <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold">Revenue</span>
                   </motion.div>
                   <motion.div initial={{ height: 0 }} animate={{ height: "30%" }} className="w-1/3 bg-green-400 relative border border-green-500">
                     <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold">Profit</span>
                   </motion.div>
                </div>
             </div>
             <p className="font-serif text-lg leading-relaxed">
               You are launching a local consulting business. You have $500 to start. Should you spend $400 on a fancy logo and website, or spend $50 on a domain and $450 on targeted outreach/ads to get your first paying client?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('logo'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'logo' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Build the Brand</h4>
                 <p className="text-sm">If you look professional, clients will naturally trust you and come to you.</p>
               </button>
               <button onClick={() => { setSelectedOption('sales'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'sales' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Focus on Sales</h4>
                 <p className="text-sm">Revenue is oxygen. Get a client first, then reinvest the profit into better branding later.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('sales', 'biz-dev', 'Biz Dev Pro', '👔', 300)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Launch Business
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Revenue solves all problems. Without a paying client, you just have an expensive hobby. (+300 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Wrong focus! A beautiful logo on a business with no clients is worthless. Try again.</p>
                </motion.div>
             )}
           </div>
         );
      }
    }
    if (trackId === 'digital-infrastructure') {
       if (moduleId === '0') {
         return (
           <div className="space-y-6">
             <div className="mb-8 p-6 bg-stone-50 border border-brand-line overflow-hidden">
                <h4 className="font-bold uppercase tracking-widest text-xs mb-4 select-none">Agent Architecture Visual</h4>
                <div className="flex flex-col md:flex-row gap-4 h-48 select-none items-center justify-center">
                   <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-4 border-2 border-brand-ink bg-white flex flex-col items-center">
                     <span className="font-bold text-sm">System Prompt</span>
                     <span className="text-xs opacity-80">(The Brain)</span>
                   </motion.div>
                   <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="text-brand-accent">
                     <Cpu className="w-8 h-8" />
                   </motion.div>
                   <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="p-4 border-2 border-brand-accent bg-brand-bg flex flex-col items-center">
                     <span className="font-bold text-sm text-brand-accent">Tools/Plugins</span>
                     <span className="text-xs opacity-80">(The Hands)</span>
                   </motion.div>
                   <motion.div animate={{ rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="text-brand-accent hidden md:block">
                     <Cpu className="w-8 h-8" />
                   </motion.div>
                   <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="p-4 border-2 border-brand-ink bg-white flex flex-col items-center">
                     <span className="font-bold text-sm">Memory Array</span>
                     <span className="text-xs opacity-80">(The Past)</span>
                   </motion.div>
                </div>
             </div>
             <p className="font-serif text-lg leading-relaxed">
               You are building an agent to review business plans. What is the most critical piece of its architecture that prevents it from losing context over a long conversation?
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <button onClick={() => { setSelectedOption('tools'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'tools' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Web Search Tool</h4>
                 <p className="text-sm">So it can look up new concepts instantly.</p>
               </button>
               <button onClick={() => { setSelectedOption('memory'); setIsCorrect(null); }} className={`p-6 border-2 text-left ${selectedOption === 'memory' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}>
                 <h4 className="font-bold mb-2">Rolling Memory Buffer</h4>
                 <p className="text-sm">So it can remember the business plan details mentioned 10 messages ago.</p>
               </button>
             </div>
             <div className="pt-4">
               <button onClick={() => checkOptionAnswer('memory', 'memory-master', 'Memory Master', '🧠', 250)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
                 Finalize Blueprint
               </button>
             </div>
             {(isCorrect === true || hasCompleted) && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 mt-6">
                  <p className="text-green-800 font-serif leading-relaxed">Correct! Without memory, the agent treats every prompt like the first time it met you. (+250 XP)</p>
                </motion.div>
             )}
             {isCorrect === false && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
                   <p className="text-red-800 font-bold text-sm">Wrong component! Web searching doesn't help with recalling past conversation context.</p>
                </motion.div>
             )}
           </div>
         );
       }
    }

    if (trackId === 'systems-leverage') {
      if (moduleId === '1') {
      return (
        <div className="space-y-6">
          <p className="font-serif text-lg leading-relaxed">
            Welcome to the Escape Room Prompt Challenge! You must craft a prompt that instructs the system to act as a fully autonomous AI system. What is the core phrase often used to describe this entity?
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <input 
              type="text" 
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setIsCorrect(null);
              }}
              disabled={hasCompleted && isCorrect === true}
              placeholder="Enter phrase (hint: a_ent)"
              className="px-4 py-3 border-2 border-brand-ink font-bold text-lg focus:outline-none focus:border-brand-accent w-64 disabled:opacity-50"
            />
            <button 
              onClick={checkTextAnswer} 
              disabled={hasCompleted && isCorrect === true}
              className="brutalist-button px-8 py-3 text-sm disabled:opacity-50"
            >
              Verify Prompt
            </button>
          </div>
          {(isCorrect === true || hasCompleted) && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 flex items-start gap-4 mt-6">
              <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0" />
              <div>
                <h4 className="font-bold text-green-900 uppercase tracking-widest mb-2 flex items-center gap-3">
                  Prompt Accepted
                  {justEarnedXP && <span className="bg-brand-accent text-white text-[10px] px-2 py-1">+{justEarnedXP} XP Earned!</span>}
                </h4>
                <p className="text-green-800 text-sm font-serif leading-relaxed">
                  Excellent! You understand basic terminology. "Agent" is the correct term for autonomous entities that act on your behalf.
                </p>
              </div>
            </motion.div>
          )}
          {isCorrect === false && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
              <p className="text-red-800 font-bold text-sm">Not quite. Try thinking of the word we use for "Digital Employee".</p>
            </motion.div>
          )}
        </div>
      );
      }
    }

    if (trackId === 'digital-infrastructure') {
      if (moduleId === '2') {
        return (
          <div className="space-y-6">
            <p className="font-serif text-lg leading-relaxed">
              You are designing a multi-agent system. Which design pattern provides the most reliable task delegation between a researcher bot and a summary bot?
            </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <button 
            onClick={() => { setSelectedOption('monolithic'); setIsCorrect(null); }}
            className={`p-6 border-2 text-left transition-colors ${selectedOption === 'monolithic' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}
            disabled={hasCompleted && isCorrect === true}
          >
            <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Monolithic Zero-Shot</h4>
            <p className="text-sm font-serif opacity-80">Send one massive prompt to a single model and hope it gets everything right.</p>
          </button>
          <button 
            onClick={() => { setSelectedOption('sequential'); setIsCorrect(null); }}
            className={`p-6 border-2 text-left transition-colors ${selectedOption === 'sequential' ? 'border-brand-accent bg-amber-50' : 'border-brand-ink hover:bg-stone-50'}`}
            disabled={hasCompleted && isCorrect === true}
          >
            <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Sequential Handoff</h4>
            <p className="text-sm font-serif opacity-80">Agent 1 outputs raw data to a structured memory object, triggering Agent 2 to process it.</p>
          </button>
        </div>
        <div className="pt-4">
          <button onClick={() => checkOptionAnswer('sequential', 'architect', 'System Architect', '🏗️', 200)} disabled={!selectedOption || (hasCompleted && isCorrect === true)} className="brutalist-button px-8 py-3 text-sm disabled:opacity-50">
            Deploy Architecture
          </button>
        </div>
        {(isCorrect === true || hasCompleted) && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-green-50 border-2 border-green-600 flex items-start gap-4 mt-6">
            <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0" />
            <div>
              <h4 className="font-bold text-green-900 uppercase tracking-widest mb-2 flex items-center gap-3">
                Architecture Verified
                {justEarnedXP && <span className="bg-brand-accent text-white text-[10px] px-2 py-1">+{justEarnedXP} XP Earned!</span>}
              </h4>
              <p className="text-green-800 text-sm font-serif leading-relaxed">
                Correct. Sequential handoff ensures that data is cleanly passed and isolates failure modes to specific agents.
              </p>
            </div>
          </motion.div>
        )}
        {isCorrect === false && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border-l-4 border-red-500 mt-6">
            <p className="text-red-800 font-bold text-sm">A monolithic approach is incredibly error-prone and hard to debug. Try again!</p>
          </motion.div>
        )}
      </div>
    );
      }
    }

    return (
      <div className="space-y-6 text-center py-12">
        <div className="w-16 h-16 mx-auto bg-stone-100 flex items-center justify-center text-2xl border border-brand-ink mb-6">🎯</div>
        <h3 className="font-bold uppercase tracking-widest text-brand-ink text-xl">Mission Briefing</h3>
        <p className="font-serif opacity-80 mb-8 max-w-md mx-auto">
          Execute the required real-world steps described in the module documentation. Once the protocol is active, certify your completion below.
        </p>
        <button 
          onClick={() => {
            if (!hasCompleted) {
              setJustEarnedXP(500);
              addXP(500);
              markModuleComplete(uniqueModuleId);
              awardBadge({ id: `badge-${trackId}-${moduleId}`, name: 'Protocol Finalized', description: 'Mastered standard mission operation.', icon: '✅' });
            }
          }} 
          disabled={hasCompleted} 
          className="brutalist-button px-8 py-4 bg-brand-accent text-white border-brand-accent hover:bg-brand-ink disabled:opacity-50"
        >
          {hasCompleted ? "Mission Sequence Complete" : "Certify Completion (+500 XP)"}
        </button>
      </div>
    );
  };

  const steps = [
    { id: "intro", title: "Video Briefing", type: "video", duration: "5 min" },
    { id: "concept", title: "Documentation", type: "reading", duration: "10 min" },
    { id: "practice", title: "Boss Challenge", type: "interactive", duration: "15 min" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
      <Link to={`/tracks/${trackId}`} className="inline-flex items-center text-xs font-bold uppercase tracking-widest hover:text-brand-accent border-b border-transparent hover:border-brand-accent pb-1 transition-colors relative z-10">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Level
      </Link>

      <header className="border-b border-brand-line pb-12 relative">
        <div className="flex justify-between items-start mb-6">
           <span className="bg-brand-ink text-brand-bg px-3 py-1 font-bold uppercase tracking-widest text-[11px] shadow-[2px_2px_0px_var(--color-brand-accent)]">
             Module Sandbox
           </span>
           <span className="discipline-tag">{moduleConfig.type}</span>
        </div>
        <h1 className="impact-sub mb-6">{moduleConfig.title}</h1>
        <p className="text-xl font-light max-w-3xl opacity-80 leading-relaxed font-serif">{moduleConfig.description}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          
          {!isPlaying ? (
            <div 
              onClick={() => setIsPlaying(true)}
              className="brutalist-card-accent bg-brand-bg aspect-video flex flex-col items-center justify-center relative group cursor-pointer overflow-hidden text-center p-8"
            >
              <div className="w-20 h-20 bg-brand-accent rounded-full flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-[4px_4px_0px_var(--color-brand-ink)]">
                <Play className="w-8 h-8 ml-2" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-widest mb-2">Launch Sandbox</h3>
              <p className="font-serif opacity-80">Gain XP & Mastery</p>
            </div>
          ) : (
            <div className="border border-brand-ink p-8 bg-white shadow-[8px_8px_0px_var(--color-brand-ink)] relative overflow-hidden">
               <div className="mb-8 border-b border-brand-line pb-6">
                 <h3 className="font-bold text-sm tracking-widest uppercase mb-2 text-brand-accent">Boss Battle!</h3>
                 <h2 className="text-3xl font-black uppercase tracking-tight">Interactive Protocol</h2>
               </div>
               {renderGameContent()}
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div className="border border-brand-ink p-8 bg-white shadow-[8px_8px_0px_var(--color-brand-ink)]">
            <h3 className="font-bold uppercase tracking-widest mb-6 border-b border-brand-line pb-4">Module Protocol</h3>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={step.id} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full border-2 ${isPlaying && step.id === 'practice' ? 'border-brand-accent bg-brand-accent text-white' : 'border-brand-ink bg-brand-bg text-brand-ink'} flex items-center justify-center text-xs font-bold transition-colors`}>
                      {index + 1}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-0.5 h-full bg-brand-line mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <h4 className={`font-bold uppercase text-sm mb-1 transition-colors cursor-pointer ${isPlaying && step.id === 'practice' ? 'text-brand-accent' : 'group-hover:text-brand-accent'}`}>{step.title}</h4>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-60 bg-stone-100 px-2 py-1 rounded inline-block">{step.type} • {step.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

