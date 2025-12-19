import { UserInputContext } from '@/app/_contextApi/UserInputContext';
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import React, { useContext } from 'react'

const SelectOption = () => {

    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);

    const handleSelect = (fieldname, value) => {
        setUserCourseInput(prev => ({
            ...prev,
            [fieldname]: value,
        }))


    }
    return (
        <div className='grid grid-cols-2 gap-10 mt-10'>
            <div>
                <label >Difficulty Level</label>
                <Select onValueChange={(value) => handleSelect('level', value)}
                    defaultValue={userCourseInput?.level}>
                    <SelectTrigger >
                        <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <label >Course Duration</label>
                <Select onValueChange={(value) => handleSelect('duration', value)}
                    defaultValue={userCourseInput?.duration}>
                    <SelectTrigger >
                        <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1 Hour">1 Hour</SelectItem>
                        <SelectItem value="2 Hours">2 Hours</SelectItem>
                        <SelectItem value="3 Hours or more">3 Hours or more</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <label >Add Video</label>
                <Select onValueChange={(value) => handleSelect('displayVideo', value)}
                    defaultValue={userCourseInput?.displayVideo}>
                    <SelectTrigger  >
                        <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <label >No of Chapters</label>
                <Input type="number" onChange={(e) => handleSelect('noOfChapters', e.target.value)}
                    defaultValue={userCourseInput?.noOfChapters} />
            </div>

        </div>
    )
}

export default SelectOption