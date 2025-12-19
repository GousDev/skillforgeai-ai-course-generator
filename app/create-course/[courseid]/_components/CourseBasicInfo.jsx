import { Button } from "@/components/ui/button"
import Image from "next/image"
import { BiCategory } from "react-icons/bi"
import EditBasicInfo from "./EditBasicInfo"
import { useEffect, useState } from "react"
import { supabase } from "@/configs/Supabase.js"
import { db } from "@/configs/db.js"
import { CourseList } from "@/configs/schema.js"
import { eq } from "drizzle-orm"
import Link from "next/link";



const CourseBasicInfo = ({ course, refreshData, edit = true }) => {
    const [fileName, setFileName] = useState('');
    const [selectedFile, setSelectedFile] = useState();


    useEffect(() => {
        setFileName(`${Date.now()}.jpg`);
    }, []);

    useEffect(() => {
        if (course) {
            setSelectedFile(course?.courseBanner);
            console.log(course?.courseBanner)
        }
    }, [course])



    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        console.log(file);

        setSelectedFile(URL.createObjectURL(file));


        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('ai-course')
            .upload(`banners/${fileName}`, file);

        if (uploadError) {
            console.error('❌ Upload failed:', uploadError.message);
            return;
        }

        console.log('✅ Upload complete:', uploadData);

        const { data: { publicUrl }, error: urlError, } = supabase.storage
            .from('ai-course')
            .getPublicUrl(`banners/${fileName}`);

        if (urlError) {
            console.error('❌ Failed to get URL:', urlError.message);
            return;
        }

        console.log('🌐 File URL:', publicUrl);

        await db.update(CourseList).set({
            courseBanner: publicUrl
        }).where(eq(CourseList?.id, course?.id))

    }


    return (
        <div className="p-10 border rounded-xl shadow-sm mt-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <h1 className="text-2xl font-bold flex gap-2 ">{course?.courseOutput?.CourseName}
                        {edit && <EditBasicInfo course={course} refreshData={() => refreshData(true)} />}
                    </h1>
                    <p className="text-sm mt-3 text-gray-600">{course?.courseOutput?.Description}</p>
                    <h2 className="text-md font-medium mt-3 flex text-[#3423ce] items-center gap-2"><BiCategory />{course?.courseOutput?.Category}</h2>

                    {!edit && <Link href={`/course/${course?.courseid}/start`}>
                        <Button className='w-full mt-5'>Start</Button>
                    </Link>}
                </div>
                <div>
                    <label htmlFor="course-image">
                        <Image src={selectedFile ? selectedFile : '/placeholder.png'} width={300} height={300} alt="Placeholder" className="w-full rounded-xl h-[250px] object-cover" />
                        {edit && <input type="file" id="course-image" className="opacity-0" onChange={(e) => handleFileUpload(e)} />}
                    </label>
                </div>
            </div>
        </div>
    )
}

export default CourseBasicInfo