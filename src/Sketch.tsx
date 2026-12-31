const paths = [
  'M13 21Q49 16 86 22L85 83Q49 80 14 84ZM15 39L84 38M31 11L30 30M67 11L68 29M33 59L44 70 66 48',
  'M16 86L15 15 60 12 60 85M7 86H78M30 27L31 85M45 53L45 54M56 48Q70 49 91 46L80 35M91 46L80 59',
  'M24 19L79 16 82 87 21 85ZM37 13Q55 5 66 14L65 26 37 27ZM32 47l5 5 9-12M54 46L71 45M33 65l4 5 9-12M54 65h16',
  'M18 39Q50 35 85 39L90 80 11 82ZM30 38L33 13 67 14 69 37M40 24L61 25M27 51H71V61H27ZM33 71h4M48 71h4M63 71h4',
  'M13 28Q11 13 50 13T87 28V76Q87 90 50 90T13 76ZM13 28C13 46 88 46 87 28M13 51C13 68 88 68 87 51',
  'M11 20L87 17 90 76 9 79ZM29 90L71 89M49 78V89M28 48l14 12 25-27',
  'M19 73Q0 62 14 43L14 42Q20 36 30 37C31 2 82 10 79 40 106 40 100 78 80 75H64M49 90V44L36 56M49 44L63 57',
  'M18 13L70 12 80 25 82 83 16 86ZM28 32h25M28 45h14M38 68L75 31 84 40 48 77 33 81Z',
  'M49 90V62Q49 50 36 50H21V12M8 25L21 12 34 25M49 68Q49 50 65 50H80V12M67 25L80 12 93 25',
]

export default function Sketch({ icon, label, n }: { icon: number; label: string; n: number }) {
  return (
    <div className={'node n' + n}>
      <u>{n}</u>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="4.6"
      >
        <path d={paths[icon]} />
      </svg>
      <b>{label}</b>
    </div>
  )
}

const steps = ['목표 설정', '구조 설계', '반례 검토', '격리 테스트', '배포']
const icons = [2, 4, 8, 5, 6]
export function Process({ className }: { className: string }) {
  return (
    <div className={className}>
      {steps.map((label, i) => (
        <Sketch key={label} icon={icons[i]} label={label} n={i + 1} />
      ))}
    </div>
  )
}
