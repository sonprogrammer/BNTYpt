import { useState, useId, ChangeEvent, FormEvent } from 'react';
import { FileInputWrapper, PreviewContainer } from './style';

import { Images } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCreateBodyCheckPost } from '../../hooks/useCreateBodyCheckPost';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { Sheet } from '../ui/Sheet';





const PostForm = ({onSuccess}: {onSuccess: () => void}) => {
  const formId = useId();
  const uploadId = useId();
  const [text, setText] = useState<string>('');
  const [images, setImages] = useState<File[]>([]);
  const [imagePreview, setImagePreview] = useState<string[]>([]);

  const { mutate: createPost, isPending} = useCreateBodyCheckPost()

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => setText(e.target.value);
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files)
      setImages(fileArray);

      const previewUrls = fileArray.map((file) => URL.createObjectURL(file))
      setImagePreview(previewUrls)
    }
  };




  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text || images.length === 0) return toast.error('사진과 설명을 모두 입력해 주세요.');

    const toastId = toast.loading('사진을 올리고 있어요.');

    createPost({text,files: images}, {
      onSuccess: () => {
        toast.success('사진을 추가했어요.', {id: toastId})
        setText('')
        setImages([])
        setImagePreview([])
        onSuccess()
      },
      onError: (error) => {
        console.error(error)
        toast.error('사진을 추가하지 못했어요.', { id: toastId })
      }
    })

  };



  return (
    <Sheet
      open
      title="사진 추가"
      onClose={onSuccess}
      actions={(
        <Button type="submit" form={formId} className="w-full" disabled={isPending}>
          {isPending ? '저장하는 중' : '게시하기'}
        </Button>
      )}
    >
      <form id={formId} className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Field label="사진 설명">
          <input
            placeholder="예: 오운완! 가슴 운동 완료"
            value={text}
            onChange={handleTextChange}
          />
        </Field>
        <FileInputWrapper>
          <input type="file" id={uploadId} multiple accept="image/*" onChange={handleImageChange} />
          <label htmlFor={uploadId}>
            <Images size={20} aria-hidden="true" />
            <span>{images.length > 0 ? `${images.length}장의 사진 선택됨` : '사진 고르기'}</span>
          </label>
        </FileInputWrapper>

        {imagePreview.length > 0 && (
          <PreviewContainer>
            {imagePreview.map((preview, index) => (
              <img key={index} src={preview} alt={`미리보기 ${index + 1}`} />
            ))}
          </PreviewContainer>
        )}
      </form>
    </Sheet>
  );
};

export default PostForm;
