import * as React from 'react'
import FormContainer from '../FormContainer/FormContainer'
import { UrlData } from "../../interface/UrlData"
import axios from 'axios'
import { serverUrl } from '../../helpers/Constants'
import DataTable from '../DataTable/DataTable'

const Container: React.FunctionComponent = () => {

  const [data, setData] = React.useState<UrlData[]>([]);
  const [reload, setReload] = React.useState<boolean>(false);
  const [loading, setLoading] = React.useState<boolean>(true);

  const updateReloadState = (): void => {
    setReload(true);
  }

  const fetchTableData = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const response = await axios.get(`${serverUrl}/shortUrl`);
      setData(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      if (!silent) setLoading(false);
      setReload(false);
    }
  }

  React.useEffect(() => {
    fetchTableData();
  }, [reload]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      fetchTableData(true);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]">
      <FormContainer updateReloadState={updateReloadState} />
      <DataTable updateReloadState={updateReloadState} data={data} loading={loading} />
    </div>
  )
}

export default Container