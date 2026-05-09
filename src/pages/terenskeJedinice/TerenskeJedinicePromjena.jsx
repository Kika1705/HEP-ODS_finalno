import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import TerenskeJediniceService from "../../services/terenskeJedinice/TerenskeJediniceService"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"

export default function TerenskeJedinicePromjena(){

    const navigate = useNavigate()
    const params = useParams()
    const [jedinica, setJedinica] = useState({})
    const [aktivan, setAktivan] = useState(false)

    useEffect(()=>{
        ucitajJedinicu()
    },[])

    async function ucitajJedinicu() {
        await TerenskeJediniceService.getBySifra(params.sifra).then((odgovor)=>{
            setJedinica(odgovor.data)
            setAktivan(odgovor.data.aktivan)
        })
    }

    async function promjeni(jedinica) {
        await TerenskeJediniceService.promjeni(params.sifra, jedinica).then(()=>{
            navigate(RouteNames.TERENSKE_JEDINICE)
        })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const podaci = new FormData(e.target)
        promjeni({
            naziv: podaci.get('naziv'),
            adresa: podaci.get('adresa'),
            telefon: podaci.get('telefon'),
            aktivan: aktivan
        })
    }

    return(
        <>
            <h3>Promjena terenske jedinice</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv</Form.Label>
                    <Form.Control type="text" name="naziv" required
                    defaultValue={jedinica.naziv}/>
                </Form.Group>

                <Form.Group controlId="adresa">
                    <Form.Label>Adresa</Form.Label>
                    <Form.Control type="text" name="adresa"
                    defaultValue={jedinica.adresa}/>
                </Form.Group>

                <Form.Group controlId="telefon">
                    <Form.Label>Telefon</Form.Label>
                    <Form.Control type="text" name="telefon"
                    defaultValue={jedinica.telefon}/>
                </Form.Group>

                <Form.Group controlId="aktivan">
                    <Form.Check label="Aktivan" name="aktivan"
                    checked={aktivan}
                    onChange={(e)=>{setAktivan(e.target.checked)}}/>
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.TERENSKE_JEDINICE} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Promjeni terensku jedinicu
                        </Button>
                    </Col>
                </Row>

            </Form>
        </>
    )
}
