import CategoryList from "@/app/_category/CategoryList"
import { UserInputContext } from "@/app/_contextApi/UserInputContext";
import Image from "next/image"
import { useContext } from "react"


const CategorySelection = () => {

    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);

    const handleCategory = (ctg) => {
        setUserCourseInput(prev => ({
            ...prev,
            category: ctg,
        })
        )
    }

    return (
        <div className=" px-10">
            <h2 className="mt-10 text-xl">Select Category</h2>
            <div className="grid grid-cols-3 gap-6   mt-10">
                {CategoryList.map((item, index) => (
                    <div key={index} className={`flex flex-col justify-center items-center p-5  border rounded-xl hover:border-[#3423ce] hover:bg-blue-100 cursor-pointer
                    ${userCourseInput?.category === item.name && 'bg-blue-100 border-[#3423ce]'}   
                    `}
                        onClick={() => handleCategory(item.name)}
                    >
                        <Image src={item.icon} width={50} height={50} alt={item.name} />
                        <h2 className="text-sm md:text-xl">{item.name}</h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CategorySelection