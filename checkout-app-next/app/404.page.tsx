import { NextPage } from "next";
import Head from "next/head";

const Page404: NextPage = () => {
  return (
    <div>
      <Head>
        <title>Página não encontrada</title>
      </Head>

      <h4 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
        404 - Página não encontrada
      </h4>
    </div>
  );
};

export default Page404;