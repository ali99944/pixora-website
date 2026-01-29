// import React, { useState, useRef, useCallback } from 'react';

// // ============================================================================
// // TOGGLE SWITCH COMPONENT
// // ============================================================================

// interface ToggleSwitchProps {
//   checked: boolean;
//   onChange: (checked: boolean) => void;
//   disabled?: boolean;
//   activeColor?: string;
//   inactiveColor?: string;
//   thumbColor?: string;
//   activeThumbColor?: string;
//   size?: 'sm' | 'md' | 'lg' | 'xl';
//   thumbIcon?: React.ReactNode;
//   activeThumbIcon?: React.ReactNode;
//   showRipple?: boolean;
//   loading?: boolean;
//   label?: string;
//   labelPosition?: 'left' | 'right';
//   className?: string;
//   trackClassName?: string;
//   thumbClassName?: string;
// }

// export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
//   checked,
//   onChange,
//   disabled = false,
//   activeColor = 'bg-indigo-500',
//   inactiveColor = 'bg-zinc-600',
//   thumbColor = 'bg-white',
//   activeThumbColor,
//   size = 'md',
//   thumbIcon,
//   activeThumbIcon,
//   showRipple = false,
//   loading = false,
//   label,
//   labelPosition = 'right',
//   className = '',
//   trackClassName = '',
//   thumbClassName = ''
// }) => {
//   const [isPressed, setIsPressed] = useState(false);

//   const sizes = {
//     sm: { 
//       container: 'w-8 h-4', 
//       thumb: 'w-3 h-3', 
//       translate: 'translate-x-4',
//       iconSize: 'w-2 h-2'
//     },
//     md: { 
//       container: 'w-12 h-6', 
//       thumb: 'w-4 h-4', 
//       translate: 'translate-x-6',
//       iconSize: 'w-3 h-3'
//     },
//     lg: { 
//       container: 'w-16 h-8', 
//       thumb: 'w-6 h-6', 
//       translate: 'translate-x-8',
//       iconSize: 'w-4 h-4'
//     },
//     xl: { 
//       container: 'w-20 h-10', 
//       thumb: 'w-8 h-8', 
//       translate: 'translate-x-10',
//       iconSize: 'w-5 h-5'
//     }
//   };

//   const { container, thumb, translate, iconSize } = sizes[size];
//   const currentThumbColor = checked ? (activeThumbColor || thumbColor) : thumbColor;
//   const currentIcon = checked ? (activeThumbIcon || thumbIcon) : thumbIcon;

//   const switchElement = (
//     <div 
//       onClick={() => !disabled && !loading && onChange(!checked)}
//       onMouseDown={() => setIsPressed(true)}
//       onMouseUp={() => setIsPressed(false)}
//       onMouseLeave={() => setIsPressed(false)}
//       className={`
//         ${container} rounded-full p-1 cursor-pointer transition-all duration-300 relative
//         ${checked ? activeColor : inactiveColor}
//         ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
//         ${loading ? 'cursor-wait' : ''}
        
//         ${trackClassName}
//       `}
//     >
//       {showRipple && !disabled && (
//         <div className={`
//           absolute inset-0 rounded-full transition-opacity duration-300
//           ${checked ? 'bg-indigo-400/30' : 'bg-zinc-500/30'}
//           ${isPressed ? 'opacity-100' : 'opacity-0'}
//         `} />
//       )}

//       <div 
//         className={`
//           ${thumb} rounded-full shadow-lg transition-all duration-300 flex items-center justify-center
//           ${currentThumbColor}
//           ${checked ? translate : 'translate-x-0'}
//           ${loading ? 'animate-pulse' : ''}
//           ${thumbClassName}
//         `}
//       >
//         {loading ? (
//           <div className={`${iconSize} border-2 border-zinc-400 border-t-transparent rounded-full animate-spin`} />
//         ) : currentIcon ? (
//           <div className={`${iconSize} flex items-center justify-center`}>
//             {currentIcon}
//           </div>
//         ) : null}
//       </div>
//     </div>
//   );

//   if (label) {
//     return (
//       <div className={`flex items-center gap-3 ${className}`}>
//         {labelPosition === 'left' && <span className="text-sm text-zinc-300">{label}</span>}
//         {switchElement}
//         {labelPosition === 'right' && <span className="text-sm text-zinc-300">{label}</span>}
//       </div>
//     );
//   }

//   return <div className={className}>{switchElement}</div>;
// };

// // ============================================================================
// // SLIDER COMPONENT (ULTRA SMOOTH)
// // ============================================================================

// interface SliderProps {
//   value: number;
//   onChange: (value: number) => void;
//   min?: number;
//   max?: number;
//   step?: number;
//   disabled?: boolean;
//   showValue?: boolean;
//   valueFormatter?: (value: number) => string;
//   accentColor?: string;
//   trackColor?: string;
//   trailColor?: string;
//   thumbColor?: string;
//   thumbSize?: 'sm' | 'md' | 'lg';
//   width?: string;
//   showMinMax?: boolean;
//   showMarkers?: boolean;
//   markers?: number[];
//   orientation?: 'horizontal' | 'vertical';
//   height?: string;
//   tooltip?: boolean;
//   tooltipFormatter?: (value: number) => string;
//   className?: string;
//   onChangeStart?: (value: number) => void;
//   onChangeEnd?: (value: number) => void;
// }

// export const Slider: React.FC<SliderProps> = ({
//   value,
//   onChange,
//   min = 0,
//   max = 100,
//   step = 1,
//   disabled = false,
//   showValue = true,
//   valueFormatter = (val) => `${val}%`,
//   accentColor = 'bg-indigo-500',
//   trackColor = 'bg-zinc-600',
//   trailColor,
//   thumbColor = 'bg-white',
//   thumbSize = 'md',
//   width = 'w-32',
//   showMinMax = false,
//   showMarkers = false,
//   markers = [],
//   orientation = 'horizontal',
//   height = 'h-32',
//   tooltip = false,
//   tooltipFormatter,
//   className = '',
//   onChangeStart,
//   onChangeEnd
// }) => {
//   const [isDragging, setIsDragging] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);
//   const sliderRef = useRef<HTMLDivElement>(null);
//   const rafRef = useRef<number>();

//   const thumbSizes = {
//     sm: 'w-3 h-3',
//     md: 'w-4 h-4',
//     lg: 'w-5 h-5'
//   };

//   const percentage = ((value - min) / (max - min)) * 100;
//   const displayValue = (tooltipFormatter || valueFormatter)(value);

//   const updateValue = useCallback((clientX: number, clientY: number) => {
//     if (!sliderRef.current || disabled) return;

//     const rect = sliderRef.current.getBoundingClientRect();
//     let ratio: number;

//     if (orientation === 'vertical') {
//       ratio = 1 - (clientY - rect.top) / rect.height;
//     } else {
//       ratio = (clientX - rect.left) / rect.width;
//     }

//     ratio = Math.max(0, Math.min(1, ratio));
//     const rawValue = min + ratio * (max - min);
//     const steppedValue = Math.round(rawValue / step) * step;
//     const clampedValue = Math.max(min, Math.min(max, steppedValue));

//     if (clampedValue !== value) {
//       onChange(clampedValue);
//     }
//   }, [min, max, step, value, onChange, disabled, orientation]);

//   const handleMouseDown = useCallback((e: React.MouseEvent) => {
//     if (disabled) return;
//     e.preventDefault();
//     setIsDragging(true);
//     setShowTooltip(true);
//     onChangeStart?.(value);
//     updateValue(e.clientX, e.clientY);
//   }, [disabled, value, onChangeStart, updateValue]);

//   const handleMouseMove = useCallback((e: MouseEvent) => {
//     if (!isDragging) return;
    
//     if (rafRef.current) {
//       cancelAnimationFrame(rafRef.current);
//     }

//     rafRef.current = requestAnimationFrame(() => {
//       updateValue(e.clientX, e.clientY);
//     });
//   }, [isDragging, updateValue]);

//   const handleMouseUp = useCallback(() => {
//     if (!isDragging) return;
//     setIsDragging(false);
//     if (!tooltip) setShowTooltip(false);
//     onChangeEnd?.(value);
    
//     if (rafRef.current) {
//       cancelAnimationFrame(rafRef.current);
//     }
//   }, [isDragging, tooltip, value, onChangeEnd]);

//   React.useEffect(() => {
//     if (isDragging) {
//       document.addEventListener('mousemove', handleMouseMove);
//       document.addEventListener('mouseup', handleMouseUp);
//       return () => {
//         document.removeEventListener('mousemove', handleMouseMove);
//         document.removeEventListener('mouseup', handleMouseUp);
//       };
//     }
//   }, [isDragging, handleMouseMove, handleMouseUp]);

//   if (orientation === 'vertical') {
//     return (
//       <div className={`flex flex-col items-center gap-2 ${className}`}>
//         {showValue && (
//           <span className="text-xs font-mono text-zinc-400">
//             {valueFormatter(value)}
//           </span>
//         )}
//         <div 
//           ref={sliderRef}
//           className={`${height} w-6 relative flex justify-center cursor-pointer select-none`}
//           onMouseDown={handleMouseDown}
//         >
//           <div className="w-1.5 h-full bg-zinc-600 rounded-lg relative">
//             <div 
//               className={`absolute bottom-0 left-0 w-full rounded-lg transition-none ${trailColor || accentColor}`}
//               style={{ height: `${percentage}%` }}
//             />
//           </div>
//           <div 
//             className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
//             style={{ bottom: `calc(${percentage}% - 0.5rem)` }}
//           >
//             <div className={`
//               ${thumbSizes[thumbSize]} rounded-full shadow-lg transition-transform
//               ${thumbColor}
//               ${isDragging ? 'scale-125' : 'scale-100'}
//               ${disabled ? 'opacity-50' : ''}
//             `} />
//           </div>
//         </div>
//         {showMinMax && (
//           <div className="flex flex-col items-center gap-1 text-[10px] text-zinc-500">
//             <span>{max}</span>
//             <span>{min}</span>
//           </div>
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className={`flex flex-col gap-2 ${className}`}>
//       <div className={`${width} flex items-center gap-2 relative`}>
//         {showMinMax && (
//           <span className="text-[10px] text-zinc-500 w-8 text-left">{min}</span>
//         )}

//         <div className="flex-1 relative group">
//           <div 
//             ref={sliderRef}
//             className="h-6 flex items-center cursor-pointer select-none"
//             onMouseDown={handleMouseDown}
//             onMouseEnter={() => tooltip && setShowTooltip(true)}
//             onMouseLeave={() => !isDragging && tooltip && setShowTooltip(false)}
//           >
//             <div className={`w-full h-1.5 rounded-lg ${trackColor} relative overflow-hidden`}>
//               <div 
//                 className={`absolute left-0 top-0 h-full rounded-lg transition-none ${trailColor || accentColor}`}
//                 style={{ width: `${percentage}%` }}
//               />
              
//               {showMarkers && markers.map((marker) => {
//                 const markerPos = ((marker - min) / (max - min)) * 100;
//                 return (
//                   <div
//                     key={marker}
//                     className="absolute top-1/2 -translate-y-1/2 w-0.5 h-3 bg-zinc-400/50"
//                     style={{ left: `${markerPos}%` }}
//                   />
//                 );
//               })}
//             </div>

//             <div 
//               className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
//               style={{ left: `calc(${percentage}% - 0.5rem)` }}
//             >
//               <div className={`
//                 ${thumbSizes[thumbSize]} rounded-full shadow-lg transition-transform
//                 ${thumbColor}
//                 ${isDragging ? 'scale-125' : 'scale-100 group-hover:scale-110'}
//                 ${disabled ? 'opacity-50' : ''}
//               `}>
//                 {isDragging && (
//                   <div className={`absolute inset-0 rounded-full ${trailColor || accentColor} opacity-30 animate-ping`} />
//                 )}
//               </div>
//             </div>
//           </div>

//           {(tooltip || showTooltip) && (
//             <div 
//               className="absolute -top-8 pointer-events-none transition-opacity duration-150"
//               style={{ 
//                 left: `${percentage}%`,
//                 transform: 'translateX(-50%)',
//                 opacity: showTooltip ? 1 : 0
//               }}
//             >
//               <div className="bg-zinc-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap">
//                 {displayValue}
//                 <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-zinc-800" />
//               </div>
//             </div>
//           )}
//         </div>

//         {showMinMax && (
//           <span className="text-[10px] text-zinc-500 w-8 text-right">{max}</span>
//         )}

//         {showValue && (
//           <span className="text-xs font-mono w-10 text-right text-zinc-400">
//             {valueFormatter(value)}
//           </span>
//         )}
//       </div>
//     </div>
//   );
// };

// // ============================================================================
// // BUTTON COMPONENT
// // ============================================================================

// interface ButtonProps {
//   children: React.ReactNode;
//   onClick?: () => void;
//   variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' | 'outline';
//   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
//   disabled?: boolean;
//   loading?: boolean;
//   icon?: React.ReactNode;
//   iconPosition?: 'left' | 'right';
//   fullWidth?: boolean;
//   className?: string;
// }

// export const Button: React.FC<ButtonProps> = ({
//   children,
//   onClick,
//   variant = 'primary',
//   size = 'md',
//   disabled = false,
//   loading = false,
//   icon,
//   iconPosition = 'left',
//   fullWidth = false,
//   className = ''
// }) => {
//   const variants = {
//     primary: 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/30',
//     secondary: 'bg-zinc-700 hover:bg-zinc-600 text-white shadow-lg',
//     danger: 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/30',
//     success: 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/30',
//     ghost: 'bg-transparent hover:bg-zinc-800 text-zinc-300 hover:text-white',
//     outline: 'bg-transparent border-2 border-zinc-600 hover:border-zinc-500 text-zinc-300 hover:text-white'
//   };

//   const sizes = {
//     xs: 'px-2 py-1 text-xs',
//     sm: 'px-3 py-1.5 text-sm',
//     md: 'px-4 py-2 text-sm',
//     lg: 'px-6 py-3 text-base',
//     xl: 'px-8 py-4 text-lg'
//   };

//   const iconSizes = {
//     xs: 'w-3 h-3',
//     sm: 'w-3.5 h-3.5',
//     md: 'w-4 h-4',
//     lg: 'w-5 h-5',
//     xl: 'w-6 h-6'
//   };

//   return (
//     <button
//       onClick={onClick}
//       disabled={disabled || loading}
//       className={`
//         ${variants[variant]}
//         ${sizes[size]}
//         ${fullWidth ? 'w-full' : ''}
//         rounded-lg font-medium transition-all duration-200
//         active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
//         flex items-center justify-center gap-2
//         ${className}
//       `}
//     >
//       {loading && (
//         <div className={`${iconSizes[size]} border-2 border-current border-t-transparent rounded-full animate-spin`} />
//       )}
//       {!loading && icon && iconPosition === 'left' && (
//         <div className={iconSizes[size]}>{icon}</div>
//       )}
//       {children}
//       {!loading && icon && iconPosition === 'right' && (
//         <div className={iconSizes[size]}>{icon}</div>
//       )}
//     </button>
//   );
// };

// // ============================================================================
// // DEMO SHOWCASE
// // ============================================================================

// const MoonIcon = () => (
//   <svg className="w-full h-full" fill="white" viewBox="0 0 20 20">
//     <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
//   </svg>
// );

// const SunIcon = () => (
//   <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
//     <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
//   </svg>
// );

// const CheckIcon = () => (
//   <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//   </svg>
// );

// const RocketIcon = () => (
//   <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//   </svg>
// );

// const TrashIcon = () => (
//   <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//   </svg>
// );

// const DownloadIcon = () => (
//   <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
//   </svg>
// );

// export default function Demo() {
//   const [darkMode, setDarkMode] = useState(true);
//   const [notifications, setNotifications] = useState(false);
//   const [premium, setPremium] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [buttonLoading, setButtonLoading] = useState(false);
  
//   const [volume, setVolume] = useState(75);
//   const [brightness, setBrightness] = useState(60);
//   const [temperature, setTemperature] = useState(22);
//   const [bass, setBass] = useState(50);

//   const handleAsyncAction = () => {
//     setButtonLoading(true);
//     setTimeout(() => setButtonLoading(false), 2000);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900 flex items-center justify-center p-8">
//       <div className="w-full max-w-5xl space-y-8">
        
//         <div className="text-center space-y-2">
//           <h1 className="text-4xl font-bold text-white">
//             Premium UI Components
//           </h1>
//           <p className="text-zinc-400">
//             Ultra-smooth sliders, beautiful toggles, and versatile buttons
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-6">
          
//           {/* Toggle Switches */}
//           <div className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 border border-zinc-700/50 space-y-4">
//             <h2 className="text-xl font-semibold text-white mb-4">Toggles</h2>
            
//             <div className="space-y-3">
//               <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-xl">
//                 <div>
//                   <div className="text-sm font-medium text-white">Dark Mode</div>
//                   <div className="text-[10px] text-zinc-500">With icons</div>
//                 </div>
//                 <ToggleSwitch 
//                   checked={darkMode}
//                   onChange={setDarkMode}
//                   thumbIcon={<SunIcon />}
//                   activeThumbIcon={<MoonIcon />}
//                   activeThumbColor="bg-indigo-400"
//                   showRipple
//                 />
//               </div>

//               <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-xl">
//                 <div>
//                   <div className="text-sm font-medium text-white">Notifications</div>
//                   <div className="text-[10px] text-zinc-500">Gradient</div>
//                 </div>
//                 <ToggleSwitch 
//                   checked={notifications}
//                   onChange={setNotifications}
//                   activeColor="bg-gradient-to-r from-emerald-500 to-teal-500"
//                   size="lg"
//                 />
//               </div>

//               <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-xl">
//                 <div>
//                   <div className="text-sm font-medium text-white">Premium</div>
//                   <div className="text-[10px] text-zinc-500">Checkmark</div>
//                 </div>
//                 <ToggleSwitch 
//                   checked={premium}
//                   onChange={setPremium}
//                   activeColor="bg-amber-500"
//                   activeThumbIcon={<CheckIcon />}
//                   thumbColor="bg-amber-100"
//                   activeThumbColor="bg-white"
//                 />
//               </div>

//               <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-xl">
//                 <div>
//                   <div className="text-sm font-medium text-white">Loading</div>
//                   <div className="text-[10px] text-zinc-500">Spinner</div>
//                 </div>
//                 <ToggleSwitch 
//                   checked={loading}
//                   onChange={setLoading}
//                   loading={loading}
//                   activeColor="bg-purple-500"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Sliders */}
//           <div className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 border border-zinc-700/50 space-y-4">
//             <h2 className="text-xl font-semibold text-white mb-4">Sliders</h2>
            
//             <div className="space-y-4">
//               <div className="p-3 bg-zinc-900/50 rounded-xl">
//                 <div className="text-sm font-medium text-white mb-2">Volume</div>
//                 <Slider 
//                   value={volume}
//                   onChange={setVolume}
//                   width="w-full"
//                   trailColor="bg-indigo-500"
//                   trackColor="bg-zinc-700"
//                   tooltip
//                 />
//               </div>

//               <div className="p-3 bg-zinc-900/50 rounded-xl">
//                 <div className="text-sm font-medium text-white mb-2">Brightness</div>
//                 <Slider 
//                   value={brightness}
//                   onChange={setBrightness}
//                   width="w-full"
//                   trailColor="bg-gradient-to-r from-amber-500 to-orange-500"
//                   trackColor="bg-zinc-700"
//                   thumbColor="bg-amber-400"
//                   thumbSize="lg"
//                   showMinMax
//                 />
//               </div>

//               <div className="p-3 bg-zinc-900/50 rounded-xl">
//                 <div className="text-sm font-medium text-white mb-2">Temperature</div>
//                 <Slider 
//                   value={temperature}
//                   onChange={setTemperature}
//                   min={15}
//                   max={30}
//                   step={0.5}
//                   width="w-full"
//                   valueFormatter={(val) => `${val}°C`}
//                   trailColor="bg-gradient-to-r from-blue-500 via-green-500 to-red-500"
//                   trackColor="bg-zinc-700"
//                   showMarkers
//                   markers={[18, 22, 26]}
//                   tooltip
//                 />
//               </div>

//               <div className="p-3 bg-zinc-900/50 rounded-xl">
//                 <div className="text-sm font-medium text-white mb-2">Bass</div>
//                 <Slider 
//                   value={bass}
//                   onChange={setBass}
//                   width="w-full"
//                   trailColor="bg-rose-500"
//                   trackColor="bg-zinc-700"
//                   thumbColor="bg-rose-400"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 border border-zinc-700/50 space-y-4">
//             <h2 className="text-xl font-semibold text-white mb-4">Buttons</h2>
            
//             <div className="space-y-3">
//               <Button variant="primary" fullWidth icon={<RocketIcon />}>
//                 Deploy Now
//               </Button>

//               <Button variant="success" fullWidth icon={<CheckIcon />}>
//                 Confirm Action
//               </Button>

//               <Button variant="danger" fullWidth icon={<TrashIcon />}>
//                 Delete Item
//               </Button>

//               <Button variant="secondary" fullWidth icon={<DownloadIcon />} iconPosition="right">
//                 Download
//               </Button>

//               <Button variant="outline" fullWidth>
//                 Cancel
//               </Button>

//               <Button variant="ghost" fullWidth>
//                 Learn More
//               </Button>

//               <Button 
//                 variant="primary" 
//                 fullWidth 
//                 loading={buttonLoading}
//                 onClick={handleAsyncAction}
//               >
//                 Async Action
//               </Button>

//               <div className="flex gap-2">
//                 <Button size="xs" variant="primary">XS</Button>
//                 <Button size="sm" variant="primary">SM</Button>
//                 <Button size="md" variant="primary">MD</Button>
//                 <Button size="lg" variant="primary">LG</Button>
//               </div>

//               <Button variant="primary" fullWidth disabled>
//                 Disabled
//               </Button>
//             </div>
//           </div>

//         </div>

//         {/* Footer Info */}
//         <div className="grid md:grid-cols-3 gap-4">
//           <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-4">
//             <h3 className="text-sm font-semibold text-indigo-300 mb-2">Toggle Features</h3>
//             <div className="text-xs text-zinc-400 space-y-1">
//               <div>✓ Custom icons</div>
//               <div>✓ 4 sizes</div>
//               <div>✓ Ripple effects</div>
//               <div>✓ Loading states</div>
//             </div>
//           </div>

//           <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
//             <h3 className="text-sm font-semibold text-purple-300 mb-2">Toggle Features</h3>
//             <div className="text-xs text-zinc-400 space-y-1">
//               <div>✓ Custom icons</div>
//               <div>✓ 4 sizes</div>
//               <div>✓ Ripple effects</div>
//               <div>✓ Loading states</div>
//             </div>
//           </div>

//           <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4">
//             <h3 className="text-sm font-semibold text-rose-300 mb-2">Toggle Features</h3>
//             <div className="text-xs text-zinc-400 space-y-1">
//               <div>✓ Custom icons</div>
//               <div>✓ 4 sizes</div>
//               <div>✓ Ripple effects</div>
//               <div>✓ Loading states</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }