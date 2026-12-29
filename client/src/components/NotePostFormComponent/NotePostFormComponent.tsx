import React, { FormEvent, useId, useState } from 'react'
import { ImagePreviewWrapper, StyledSubmitEl } from './style';
import axios from 'axios';
import { Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast'
import { usePostNote } from '../../hooks/usePostNote';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { Sheet } from '../ui/Sheet';


interface Record {
    title: string;
    text: string;
    images: string[];
    uploadTime: string;
    imageUrl?: string;
    memberId: string
}

interface MemberInfo {
    memberId: string
    membersName: string
}

interface NotePostFormComponentProps {
    closeModal: () => void;
    selectedMember: MemberInfo
}


const NotePostFormComponent = ({ closeModal, selectedMember }: NotePostFormComponentProps) => {
    const formId = useId();
    const uploadId = useId();
    const [text, setText] = useState<string>('');
    const [title, setTitle] = useState<string>('');
    const [images, setImages] = useState<File[]>([]);
    const [previewImages, setPreviewImages] = useState<string[]>([]);

    const { mutateAsync: createNote, isPending} = usePostNote()


   

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setImages(files);

            const previewUrls = files.map((file) => URL.createObjectURL(file));
            setPreviewImages(previewUrls);
        }
    };
    const uploadImageToCloudinary = async (file: File): Promise<string> => {
        const formData = new FormData();
        formData.append('file', file)
        formData.append('upload_preset', 'ods04138@gmail.com')
        const res = await axios.post('https://api.cloudinary.com/v1_1/dqrsksfho/image/upload', formData);
        return res.data.secure_url
    }



    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!title || !text) {
            toast.error('제목과 내용을 입력해 주세요.')
            return
        };

        try {
            const uploadedImageUrls = await Promise.all(
                images.map(image => uploadImageToCloudinary(image))
            )


            const formData: Record = {
                title,
                text,
                images: uploadedImageUrls,
                uploadTime: new Date().toISOString(),
                memberId: selectedMember.memberId
            }
            await createNote(formData)

            setText('');
            setImages([]);
            setPreviewImages([]);
            toast.success('수업 노트를 저장했어요.')
            closeModal();


        } catch (error) {
            console.error('Error', error)
            toast.error('수업 노트를 저장하지 못했어요.')
        }

    };




    return (
        <Sheet
            open
            title={`${selectedMember.membersName}님 수업 노트`}
            onClose={closeModal}
            actions={(
                <Button type="submit" form={formId} className="w-full" disabled={isPending}>
                    {isPending ? '저장하는 중' : '노트 저장하기'}
                </Button>
            )}
        >
            <form id={formId} className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <Field label="제목">
                    <input placeholder="예: 하체 루틴" value={title} onChange={(e) => setTitle(e.target.value)} />
                </Field>

                <Field label="내용">
                    <textarea
                        className="!min-h-[200px]"
                        placeholder="오늘 운동에 대한 상세 설명이나 피드백을 남겨주세요."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                </Field>

                <StyledSubmitEl>
                    <input id={uploadId} type="file" multiple accept="image/*" onChange={handleImageChange} />
                    <label htmlFor={uploadId}>
                        <ImageIcon size={20} aria-hidden="true" />
                        {images.length > 0 ? `${images.length}장의 사진 선택됨` : '사진 고르기'}
                    </label>

                    {previewImages.length > 0 && (
                        <ImagePreviewWrapper>
                            {previewImages.map((preview, index) => (
                                <img key={index} src={preview} alt={`미리보기 ${index + 1}`} />
                            ))}
                        </ImagePreviewWrapper>
                    )}
                </StyledSubmitEl>
            </form>
        </Sheet>
    )
}

export default NotePostFormComponent
