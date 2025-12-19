import { UserInputContext } from "@/app/_contextApi/UserInputContext";
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useContext } from "react";


const TopicDescription = () => {

    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);

    const handleInput = (fieldname, value) => {
        setUserCourseInput(prev => ({
            ...prev,
            [fieldname]: value,
        }))

    }


    return (
        <div >
            <div className="mt-10">
                <label>Write the topic for which you want to generate a course (e.g React Course):</label>
                <Input placeholder="Enter your Topic..."
                    onChange={(e) => handleInput('topic', e.target.value)}
                    defaultValue={userCourseInput?.topic} />
            </div>
            <div className="mt-10 space-y-1 text-black ">
                <label className="text-black">Tell us more about your course, what you want to include in the course (Optional):</label>
                <Textarea placeholder="Enter your brief Description..."
                    onChange={(e) => handleInput('description', e.target.value)}
                    defaultValue={userCourseInput?.description} />
            </div>
        </div>
    )
}

export default TopicDescription