import React from 'react';

interface PageHeaderProps {
  icon: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
      title?: string;
      titleId?: string;
    } & React.RefAttributes<SVGSVGElement>
  >;
  title: string;
  description: string;
  baseColor: string;
  accentColor: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  icon,
  title,
  description,
  baseColor,
  accentColor,
}) => {
  const IconComponent = icon;
  return (
    <section
      className={`relative bg-gradient-to-br from-${baseColor}-900 via-${baseColor}-800 to-${accentColor}-900 text-white py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8 overflow-hidden`}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center space-y-3 sm:space-y-4">
          {/* Hero Content */}
          <div className="flex items-center justify-center space-x-3 sm:space-x-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-white/20">
              <IconComponent
                className={`h-6 w-6 sm:h-8 sm:w-8 text-${baseColor}-300`}
              />
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
              {title}
            </h1>
          </div>

          <p
            className={`text-sm sm:text-base md:text-lg text-${baseColor}-100 leading-relaxed max-w-2xl mx-auto`}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
