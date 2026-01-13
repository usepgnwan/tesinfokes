import { Op } from "sequelize";
import responses from "../helpers/response";
import   { FolderAttr , FolderModel } from "../models/FolderModel";

 
interface fcFolder extends FolderAttr {
  data?: FolderAttr[];
  total?: number;
}
export class FolderController {
    public router : any ;
    public secret :string;
    constructor(express :any, secret:any) {
        this.router = express.Router();
        this.secret = secret;
        this.registerRoutes();
    }
    registerRoutes() {

        /**
       * @swagger
       * components:
       *   schemas:
       *     Data:
       *       type: object
       *       properties:
       *         id:
       *           type: integer 
       *         title:
       *           type: string 
       *         file:
       *           type: string 
       *         ext:
       *           type: string 
       *         created_at:
       *           type: string
       *           format: date-time
       *         updated_at:
       *           type: string
       *           format: date-time
       */


        /**
         * @swagger
         * /data/list-folder:
         *   get:
         *     tags:
         *       - Folder & Files 
         *     summary: Get data folder
         *     description: list data folder
         *     parameters:
         *       - in: query
         *         name: title[]
         *         required: false
         *         schema:
         *            type: array
         *            items:
         *               type: string
         *            example: [data 1, data 2]
         *         description: Filter title using IN
         *       - in: header
         *         name: Accept
         *         required: true
         *         schema:
         *           type: string
         *           example: application/json
         *         description: Must be 'application/json'
         *       - in: header
         *         name: secret-header
         *         required: true
         *         schema:
         *           type: string
         *           example: 1Nf0k3st3s
         *         description: Authentication token in secret-header
         *     responses:
         *       200:
         *         description: Success
         *         content:
         *           application/json:
         *             schema:
         *               type: object
         *               properties:
         *                 message:
         *                   type: string
         *                   example: Now you are connected to here!!
         *       406:
         *         description: Not Acceptable (client must accept JSON)
         *       401:
         *         description: Unauthorized (invalid or missing secret-header)
         */
        this.router.get('/list-folder', async (req: any, res: any) => {
            const acceptHeader = req.headers['accept'] || '';
            const secretHeader = req.headers['secret-header'];

            if (!acceptHeader.includes('application/json')) {
                return res.status(406).json({ error: 'Client must accept application/json' });
            }

            if (secretHeader !== this.secret) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { title } = req.query;
            const titles: string[] =  Array.isArray(title) ? title : title ? [title] : [];

            try { 
                const allData: fcFolder[] = await FolderModel.findAll({ raw: true });

                if (titles.length === 0) { 
                    const roots = allData.filter(d => d.parent_id === null ||  d.parent_id ===  0);
                    const tree = roots.map(r => this.recursiveData(allData, r.id));
                    return res.json(await responses(true, 'success get data', tree));
                }
 
                const lastTitle = titles[titles.length - 1];
                const lastNode = allData.find(d => d.slug === lastTitle);

                if (!lastNode) {
                return res.status(404).json(await responses(true, 'data not found', []));
                }
 
                const chain: fcFolder[] = [];
                let current: fcFolder | undefined = lastNode;

                while (current) {
                chain.push(current);
                current = current.parent_id
                    ? allData.find(d => d.id === current!.parent_id)
                    : undefined;
                }
 
                const neededIds = new Set(chain.map(c => c.id));

                const filteredData = allData.filter(d =>
                neededIds.has(d.id) || neededIds.has(d.parent_id)
                );
 
                const root = chain[chain.length - 1];
                const tree = [this.recursiveData(filteredData, root.id)];

                return res.json(await responses(true, 'success get data', tree));

            } catch (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to fetch data' });
            }
        });
        
        /**
         * @swagger
         * /data/list-folder/{id}:
         *   get:
         *     summary: Get a folder by ID
         *     tags: [Folder & Files]
         *     parameters:
         *       - in: path
         *         name: id
         *         schema:
         *           type: integer
         *         required: true
         *         description: Numeric ID of the user to get
         *     responses:
         *       200:
         *         description: Data found
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/Data'
         *       404:
         *         description: Data not found
         *       500:
         *         description: Failed to fetch user
         */
        this.router.get('/:id', async (req:any, res:any) => {
          try {
            let row = await responses(false, "failed get data",null)
            const user = await FolderModel.findByPk(req.params.id,{raw: true});raw: true
            if (!user) return res.status(404).json(row);
            row = await responses(true, "success get data",user)
            res.json(row);
          } catch (err) {
            let row = await responses(true, "success get data",null)
            res.status(500).json(row);
          }
        }); 

          /**
         * @swagger
         * /data/list-folder/:
         *   post:
         *     summary: Create folder by  
         *     tags: [Folder & Files]
         *     requestBody:
         *       required: true
         *       content:
         *         application/json:
         *           schema:
         *             type: object
         *             properties: 
         *               title:
         *                 type: string 
         *               file:
         *                 type: string 
         *               ext:
         *                 type: string 
         *               parent_id:
         *                 type: integer 
         *     responses:
         *       200:
         *         description: Folder & Files updated successfully
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/Data'
         *       404:
         *         description: Folder & Files not found
         *       500:
         *         description: Failed to update user
         */
        this.router.post('/list-folder', async (req: any, res: any) => {
            let row = await responses(false, "failed create data", null);

            try {
                const { title } = req.body;

                if (!title) {
                    row.message = "title is required";
                    return res.status(400).json(row);
                }

                const baseSlug = this.makeSlug(title);
                let slug = baseSlug;
                let counter = 1;

                // loop sampai slug tidak tabrakan
                while (await FolderModel.findOne({ where: { slug } })) {
                    slug = `${baseSlug}-${counter}`;
                    counter++;
                }

                const newFolder = await FolderModel.create({
                    ...req.body,
                    slug
                });

                row.status = true;
                row.message = "success create";
                row.data = newFolder;

                res.status(200).json(row);
            } catch (error) {
                console.error(error);
                res.status(400).json(row);
            }
            });
    }


        
    recursiveData(data: fcFolder[],  id: number,   parentUri = ''  ): fcFolder | null {
        const current = data.find(item => item.id === id);
        if (!current) return null;

        const uri = parentUri   ? `${parentUri}/${current.slug}` : current.slug;

        const children = data
                        .filter(item => item.parent_id === current.id)
                        .map(child => this.recursiveData(data, child.id, uri))
                        .filter(Boolean) as fcFolder[];

        return {
            ...current,
            slug: uri,
            total: children.length,
            data: children
        };
    }

    makeSlug = (text: string) =>
            text
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-")
                .replace(/[^\w-]+/g, "");
                getRouter() {
            return this.router;
    }

}
