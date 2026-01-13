 

export const useFolderData = () => {
    const config = useRuntimeConfig();

    const fetchFolders = async (titles?: string[]) => {
        try {
            const response: any = await $fetch('/data/list-folder', {
                baseURL: config.public.baseapi,
                headers: {
                    Accept: 'application/json',
                    'secret-header': config.public.secretForm
                },
                params: titles?.length ? { title: titles } : undefined
            });

            const lastTitle = titles?.length   ? titles[titles.length - 1]  : null;

            const newData = lastTitle  ? replaceDeepestTitle(response.data,titles?.join('/')) : response.data;
            console.log(newData)
            return {  data: newData,     error: null, status: 'success' };

        } catch (error) {
            return {  data: null,  error,  status: 'error'  };
        }
    };
    const {  parent_id} = useData()
    function replaceDeepestTitle(tree: any[], lastTitle: string): any[] | null {
        for (const node of tree) {
            if (node.slug === lastTitle) {
                parent_id.value =node.id;
                return node.data;
            }

            if (node.data && node.data.length > 0) {
            const found = replaceDeepestTitle(node.data, lastTitle);
             if (found) {
                return found;
             };
            }
        }

        return [];
    }

  const postFolders = async (data: any) => {
        try {
            const response: any = await $fetch('/data/list-folder', {
                    method: 'POST',  
                    baseURL: config.public.baseapi,
                    headers: {
                        Accept: 'application/json',
                        'secret-header': config.public.secretForm
                    },
                        body: data  
            });

            return {
                data: response.data ?? response,
                error: null,
                status: 'success'
            };

        } catch (error: any) {
            return {
                data: null,
                error: error?.data || error,
                status: 'error'
            };
        }
        };
  return { fetchFolders , postFolders};
};