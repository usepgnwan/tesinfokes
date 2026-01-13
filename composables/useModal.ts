export const useModal = () =>{
    const show = useState('show', () => false)
    const title = useState('title', () => "Add Folder")
    const stateForm = useState('stateForm', () => "folder")
    return {show,title,stateForm}
}