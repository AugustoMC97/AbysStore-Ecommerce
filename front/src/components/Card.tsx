import { ICardProps } from '@/types/propTypes';

const Card: React.FC<ICardProps> = ({ name, price, image }) => {
  return (
    <div className="w-56 sm:w-60 bg-white rounded-xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 overflow-hidden">
      <div className="bg-gray-50 h-40 flex items-center justify-center">
        <img src={image} alt={name} className="max-h-32 object-contain transition-transform duration-300 hover:scale-105" />
      </div>

      <div className="p-3 text-center">
        <h2 className="text-xs font-medium text-gray-900 truncate">{name}</h2>

        <p className="text-blue-500 font-semibold text-xs mt-1">${price}</p>
      </div>
    </div>
  );
};

export default Card;
