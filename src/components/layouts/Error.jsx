import { Link } from 'react-router';
import bg2 from '../../../src/assets/images/error/error-bg-2.png';
import bg from '../../../src/assets/images/error/error-bg.png';
import Image from '../utils/Image';
const Error = () => {
  return (
    <section className="h-screen flex justify-center items-center relative">
      <Image src={bg} alt="Error Image" className="w-[80%] mx-auto " />
      <div className="absolute left-[48%] top-[25%]">
        <Image src={bg2} alt="Error Image" className="" />
        <div className=" text-center absolute top-30 left-1/2 -translate-x-1/2">
          <span className="font-montserrat font-bold text-[120px] text-[#5F5FFF] leading-0 inline-block">
            404
          </span>
          <p className="text-base font-normal text-[#000619]">
            Sorry, Page not Found
          </p>

          <Link to="/" className="bg-[#5F5FFF] px-8 py-4 rounded-3xl font-semibold text-sm text-white font-montserrat mt-6 inline-block">
            Back to Home Page
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Error