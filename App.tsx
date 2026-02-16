
import React, { useState, useEffect } from 'react';
import { Copy, Heart, Check, Share2 } from 'lucide-react';

const App: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const message = `إلى رهف الغالية..

أكتب لكِ هذه الرسالة بكل صدق واحترام، رهف المجالي..

أعترف بأن الخطأ كان لحظة اندفاع، لكنه علّمني الكثير. فالحقيقة أننا أحياناً قد نتعثر بالكلمات، لكن القلب يبقى صادقاً في تقديره. أتحمّل كامل المسؤولية عمّا حدث دون أي تبرير، فمكانتكِ عندي وعند عائلتي أرفع من أي سوء تفاهم.

إن وجودكِ في حياة ابنتي جنى شيء أقدّره جداً، وأحترم مشاعركِ ونبل تعاملكِ قبل أي شيء. أتمنى بصدق أن أتمكن من إصلاح ما أفسده خطئي، وأن أحظى بفرصة لاستعادة جزء من ثقتكِ الغالية التي أعتز بها كثيراً.

وفي النهاية، أحترم قراركِ مهما كان، وأتمنى لكِ دائماً كل الخير والراحة والسكينة.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 transition-all hover:shadow-2xl duration-700 opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}>
      {/* Decorative Header */}
      <div className="h-32 bg-gradient-to-r from-stone-400 to-stone-300 flex items-center justify-center relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
        <Heart 
          className={`text-white w-12 h-12 transition-all duration-1000 ease-out ${
            isVisible ? 'scale-110 opacity-100 translate-y-0' : 'scale-50 opacity-0 translate-y-4'
          }`} 
          fill="white" 
        />
      </div>

      <div className="p-8 md:p-12 relative">
        <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-md">
          <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center overflow-hidden">
            <span className={`text-stone-500 text-2xl font-bold transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>R</span>
          </div>
        </div>

        <div className="mt-8 text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">كلمات من القلب</h1>
          <p className="text-gray-500 text-sm">اعتذار صادق لرهف المجالي</p>
        </div>

        <div className="relative group">
          <div className="absolute -top-4 -right-4 text-6xl text-stone-100 serif-font transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">"</div>
          <div className="bg-stone-50 p-8 rounded-2xl border-r-4 border-stone-300 transition-colors duration-500 hover:bg-stone-100">
            <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap text-right serif-font italic">
              {message}
            </p>
          </div>
          <div className="absolute -bottom-8 -left-4 text-6xl text-stone-100 serif-font transition-transform duration-500 group-hover:scale-110 group-hover:translate-y-1">"</div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleCopy}
            disabled={copied}
            className={`relative overflow-hidden flex items-center gap-2 px-8 py-3 rounded-full transition-all duration-300 font-semibold group ${
              copied 
                ? 'bg-green-500 text-white shadow-lg scale-105' 
                : 'bg-stone-800 text-white hover:bg-stone-700 shadow-md hover:shadow-lg hover:-translate-y-1 active:translate-y-0'
            }`}
          >
            {copied && <div className="absolute inset-0 shimmer-effect pointer-events-none" />}
            <span className={`transition-all duration-300 flex items-center gap-2 ${copied ? 'scale-110' : ''}`}>
              {copied ? <Check size={18} className="animate-bounce" /> : <Copy size={18} className="group-hover:rotate-12 transition-transform" />}
              {copied ? 'تم النسخ' : 'نسخ الرسالة'}
            </span>
          </button>
          
          <button className="flex items-center gap-2 px-8 py-3 border-2 border-stone-200 text-stone-600 rounded-full hover:bg-stone-50 transition-all font-semibold hover:border-stone-400 active:scale-95">
            <Share2 size={18} />
            مشاركة
          </button>
        </div>

        <div className="mt-12 text-center border-t border-gray-100 pt-8">
          <p className={`text-gray-400 text-xs uppercase tracking-widest transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 tracking-widest' : 'opacity-0 tracking-normal'}`}>
            الاحترام هو سيد الموقف دائماً
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
