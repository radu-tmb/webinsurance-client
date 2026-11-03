import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  icon?: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
      title?: string;
      titleId?: string;
    } & React.RefAttributes<SVGSVGElement>
  >;
  baseColor?: string;
  accentColor?: string;
  variant?: 'brand' | 'light';
}

const PageHeader: React.FC<PageHeaderProps> = ({
  icon,
  title,
  description,
  variant = 'brand',
}) => {
  const IconComponent = icon;
  const isLight = variant === 'light';

  return (
    <section
      className={`relative overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 ${
        isLight
          ? 'bg-neutral text-[#1e293b]'
          : 'bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="space-y-3 text-center sm:space-y-4">
          <div className="flex items-center justify-center space-x-3 sm:space-x-4">
            {IconComponent ? (
              <div
                className={`rounded-lg p-2 sm:p-3 ${
                  isLight
                    ? 'border border-gray-200 bg-white'
                    : 'border border-white/20 bg-white/10 backdrop-blur-sm'
                }`}
              >
                <IconComponent className="h-6 w-6 text-accent sm:h-8 sm:w-8" />
              </div>
            ) : null}
            <h1
              className={`text-xl font-bold sm:text-2xl md:text-3xl lg:text-4xl ${
                isLight ? 'text-[#1e293b]' : 'text-white'
              }`}
            >
              {title}
            </h1>
          </div>

          <p
            className={`mx-auto max-w-2xl text-sm leading-relaxed sm:text-base md:text-lg ${
              isLight ? 'text-gray-600' : 'text-blue-100'
            }`}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
