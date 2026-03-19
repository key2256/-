import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ShoppingCart, FileUp, CheckCircle2, Clock, Truck, AlertTriangle, HelpCircle } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }));
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-8 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>목록으로 돌아가기</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Left: Images */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square rounded-3xl overflow-hidden bg-zinc-100 border border-zinc-100"
            >
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 cursor-pointer hover:border-emerald-500 transition-colors">
                  <img 
                    src={`https://picsum.photos/seed/${product.id}-${i}/400/400`} 
                    alt="sample"
                    className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Options & Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">
                {product.category.toUpperCase()}
              </span>
              <h1 className="text-4xl font-black text-zinc-900 mb-4 tracking-tight">
                {product.name}
              </h1>
              <p className="text-lg text-zinc-500 leading-relaxed italic font-serif">
                {product.tagline}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center gap-3">
                <Clock className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">제작 기간</p>
                  <p className="text-sm font-bold text-zinc-900">{product.leadTime}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">최소 수량</p>
                  <p className="text-sm font-bold text-zinc-900">{product.minQuantity}개부터</p>
                </div>
              </div>
            </div>

            <div className="space-y-8 mb-12">
              {product.options.map((option) => (
                <div key={option.name}>
                  <label className="text-xs font-black text-zinc-900 uppercase tracking-widest mb-4 block">
                    {option.name}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {option.values.map((val) => (
                      <button
                        key={val}
                        onClick={() => handleOptionChange(option.name, val)}
                        className={`py-3 px-4 rounded-xl text-sm font-medium border transition-all ${
                          selectedOptions[option.name] === val
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                            : 'bg-white border-zinc-200 text-zinc-600 hover:border-emerald-200'
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-8 border-t border-zinc-100">
              <div className="flex items-center justify-between mb-8">
                <span className="text-zinc-500 font-medium">예상 견적</span>
                <span className="text-3xl font-black text-zinc-900">
                  {product.price.toLocaleString()}원 <span className="text-sm font-medium text-zinc-400 italic">부터</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button className="flex-1 py-5 px-8 rounded-2xl bg-zinc-900 text-white font-bold flex items-center justify-center gap-3 hover:bg-zinc-800 transition-colors shadow-xl shadow-zinc-900/10">
                  <ShoppingCart className="w-5 h-5" />
                  <span>주문하기</span>
                </button>
                <button className="flex-1 py-5 px-8 rounded-2xl bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center gap-3 hover:bg-emerald-100 transition-colors border border-emerald-100">
                  <FileUp className="w-5 h-5" />
                  <span>파일 가이드</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-24">
          {/* Features */}
          <section>
            <h2 className="text-2xl font-black text-zinc-900 mb-12 flex items-center gap-4">
              <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm">01</span>
              제품 특징
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {product.features.map((feature, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100">
                  <div className="w-10 h-10 rounded-xl bg-white text-emerald-600 flex items-center justify-center mb-6 shadow-sm">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 mb-4">{feature}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">
                    완두프린트만의 고품질 제작 공정으로 {feature}의 완성도를 높였습니다.
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Guide */}
          <section className="p-12 rounded-[40px] bg-zinc-900 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <div className="w-full h-full bg-gradient-to-l from-emerald-500 to-transparent" />
            </div>
            <div className="relative z-10">
              <h2 className="text-2xl font-black mb-12 flex items-center gap-4">
                <span className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-sm">02</span>
                파일 작업 가이드
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <span className="text-emerald-400 font-black">AI</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">권장 파일 형식</h4>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        Adobe Illustrator (AI), PDF (고해상도), PSD 형식을 권장합니다.
                        이미지 파일(JPG, PNG)은 300dpi 이상의 해상도가 필요합니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <span className="text-emerald-400 font-black">CMYK</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">색상 모드</h4>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        반드시 CMYK 모드로 작업해 주세요. RGB 모드 작업 시 인쇄 시 색상 차이가 발생할 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <span className="text-emerald-400 font-black">3mm</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">재단 여분</h4>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        사방 3mm의 재단 여분을 포함하여 작업해 주세요. 
                        중요한 텍스트나 로고는 재단선 안쪽 5mm 이내에 배치하는 것이 안전합니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <span className="text-emerald-400 font-black">OUT</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">서체 아웃라인</h4>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        모든 텍스트는 반드시 Create Outlines(윤곽선 만들기) 처리를 해주셔야 폰트 깨짐 현상을 방지할 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Process */}
          <section>
            <h2 className="text-2xl font-black text-zinc-900 mb-12 flex items-center gap-4">
              <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm">03</span>
              주문 및 제작 프로세스
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { step: "01", title: "상품 선택", desc: "옵션 및 수량 선택" },
                { step: "02", title: "파일 업로드", desc: "디자인 파일 제출" },
                { step: "03", title: "데이터 검수", desc: "전문가 파일 확인" },
                { step: "04", title: "제작 진행", desc: "고품질 인쇄 및 가공" },
                { step: "05", title: "배송 시작", desc: "안전한 포장 및 발송" }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100 relative group">
                  <span className="text-[40px] font-black text-zinc-200 absolute top-4 right-6 group-hover:text-emerald-100 transition-colors">
                    {item.step}
                  </span>
                  <h4 className="font-bold text-zinc-900 mb-2 relative z-10">{item.title}</h4>
                  <p className="text-xs text-zinc-500 relative z-10">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Notice & Disclaimer */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-10 rounded-3xl bg-amber-50 border border-amber-100">
              <h3 className="text-lg font-black text-amber-900 mb-6 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5" />
                제작 시 유의사항 (필독)
              </h3>
              <ul className="space-y-4 text-sm text-amber-800/80 leading-relaxed list-disc pl-5">
                <li>모니터(RGB)와 실제 인쇄물(CMYK)은 색상 차이가 발생할 수 있습니다.</li>
                <li>공정 특성상 사방 1~2mm 내외의 재단 오차가 발생할 수 있습니다.</li>
                <li>합판 인쇄 특성상 동일 데이터라도 재주문 시 색상 차이가 있을 수 있습니다.</li>
                <li>파일 오류로 인한 오탈자 및 디자인 실수는 교환/환불 사유가 되지 않습니다.</li>
              </ul>
            </div>
            <div className="p-10 rounded-3xl bg-zinc-50 border border-zinc-100">
              <h3 className="text-lg font-black text-zinc-900 mb-6 flex items-center gap-3">
                <Truck className="w-5 h-5 text-emerald-600" />
                배송 및 교환 안내
              </h3>
              <ul className="space-y-4 text-sm text-zinc-500 leading-relaxed list-disc pl-5">
                <li>기본 배송비는 3,000원이며, 5만원 이상 구매 시 무료배송입니다.</li>
                <li>주문 제작 상품 특성상 단순 변심으로 인한 취소/환불은 불가합니다.</li>
                <li>제품 불량의 경우 수령 후 7일 이내 고객센터로 접수해 주세요.</li>
                <li>제주 및 도서산간 지역은 추가 배송비가 발생할 수 있습니다.</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
