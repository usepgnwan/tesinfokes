export const useData = () =>{
    const dataFolder = useState('dataFolder', () => []) 
    const parent_id = useState('parent_id', () => 0) 
    return {dataFolder ,parent_id}
}