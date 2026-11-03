import { forwardRef } from 'react';

const CarIcon = forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
  (props, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 13.5 5.4 8.4A2 2 0 0 1 7.24 7h9.52a2 2 0 0 1 1.84 1.4L21 13.5M3 13.5h18M3 13.5v3.75A1.75 1.75 0 0 0 4.75 19H6a1 1 0 0 0 1-1v-.5h10V18a1 1 0 0 0 1 1h1.25A1.75 1.75 0 0 0 21 17.25V13.5M7.25 16.25h.01M16.75 16.25h.01"
      />
    </svg>
  ),
);

CarIcon.displayName = 'CarIcon';

export default CarIcon;
