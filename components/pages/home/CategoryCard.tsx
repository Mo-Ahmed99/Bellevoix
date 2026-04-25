import Image from "next/image";
import { Category } from "@/interfaces/Category";
import Link from "next/link";
import CustomLink from "@/components/common/custom/CustomLink";

const CardTitle = ({ name }: { name: string }) => {
  return (
    <span className="text-[16px] min-[430px]:text-[18px] sm:text-[24px] md:text-[30px] lg:text-[60px]/15 font-playfair text-center">{name}</span>
  );
};

const CardFeatures = ({ features }: { features: string[] }) => {
  return (
    <div className="hidden lg:flex flex-col lg:items-start pl-2 gap-4">
      {features.slice(0, features.length - 1).map((feature, index) => (
        <p key={index}>{feature}.</p>
      ))}
    </div>
  );
};

const CardLink = ({ slug }: { slug: string }) => {
  return (
    <div className="w-full hidden lg:flex">
      <CustomLink
        icon={<span className="icon-[mdi-light--arrow-right]"></span>}
        extraClassName="w-full"
        href={`/products/${slug}`}
        name="Explore More"
        variant="outline"
      />
    </div>
  );
};

const CardText = ({ category }: { category: Category }) => {
  const { name, description, slug } = category;
  const features = description?.split(".");

  return (
    <div className="flex flex-col justify-center items-center lg:items-start gap-8 order-2 lg:order-1 w-full lg:w-2/3">
      <CardTitle name={name} />
      <CardFeatures features={features} />
      <CardLink slug={slug} />
    </div>
  );
};

const CardImage = ({ category }: { category: Category }) => {
  const { image, name, slug } = category;
  return (
    <Link href={`/products/${slug}`} className="flex flex-row justify-center rounded-md order-1 lg:order-2 w-full lg:w-1/3">
      {image ? (
        <Image className={`rounded-md ${name !== "Accessories" ? "border-2 border-primary border-double" : ""}`} src={image} alt={name} />
      ) : (
        <div style={{ width: 200, height: 200, backgroundColor: "#eee" }} />
      )}
    </Link>
  );
};

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <div className="w-full flex flex-col lg:flex-row gap-4 items-center">
      <CardText category={category} />
      <CardImage category={category} />
    </div>
  );
}
