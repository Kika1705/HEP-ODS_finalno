import { useEffect, useState } from "react"
import TerenskeJediniceService from "../../services/terenskeJedinice/TerenskeJediniceService"
import { Button, Table } from "react-bootstrap"
import { GrValidate } from "react-icons/gr"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function TerenskeJedinicePregled(){

    const navigate = useNavigate()
    const [terenskeJedinice, setTerenskeJedinice] = useState([])

    useEffect(()=>{
        ucitajTerenskeJedinice()
    },[])

    async function ucitajTerenskeJedinice() {
        await TerenskeJediniceService.get().then((odgovor)=>{
            setTerenskeJedinice(odgovor.data)
        })
    }

    async function obrisi(sifra) {
        if(!confirm('Sigurno obrisati?')){
            return
        }
        await TerenskeJediniceService.obrisi(sifra)
        ucitajTerenskeJedinice()
    }

    return(
        <>
        <Link to={RouteNames.TERENSKE_JEDINICE_NOVA}
        className="btn btn-success w-100 my-3">
            Dodaj novu terensku jedinicu
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Naziv</th>
                    <th>Adresa</th>
                    <th>Telefon</th>
                    <th>Aktivan</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {terenskeJedinice && terenskeJedinice.map((jedinica)=>(
                    <tr key={jedinica.sifra}>
                        <td>{jedinica.naziv}</td>
                        <td>{jedinica.adresa}</td>
                        <td>{jedinica.telefon}</td>
                        <td style={{textAlign: 'center'}}>
                            <GrValidate
                            size={25}
                            color={jedinica.aktivan ? 'green' : 'red'}
                            />
                        </td>
                        <td>
                            <Button onClick={()=>{navigate(`/terenske-jedinice/${jedinica.sifra}`)}}>
                                Promjeni
                            </Button>
                            &nbsp;&nbsp;
                            <Button variant="danger" onClick={()=>{obrisi(jedinica.sifra)}}>
                                Obriši
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        </>
    )
}
