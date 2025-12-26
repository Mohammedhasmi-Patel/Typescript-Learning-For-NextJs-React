type Inter1 = { id: string };
type Inter2 = { createdAt: Date };

type Entity = Inter1 & Inter2;

const e: Entity = {
  id: "hasmi_genius",
  createdAt: new Date(),
};
