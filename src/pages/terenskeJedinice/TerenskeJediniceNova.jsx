import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import TerenskeJediniceService from "../../services/terenskeJedinice/TerenskeJediniceService"

export default function TerenskeJediniceNova(){

    const navigate = useNavigate()

    async function dodaj(jedinica){
        await TerenskeJediniceService.dodaj(jedinica).then(()=>{
            navigate(RouteNames.TERENSKE_JEDINICE)
        })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const podaci = new FormData(e.target)
        dodaj({
            naziv: podaci.get('naziv'),
            adresa: podaci.get('adresa'),
            telefon: podaci.get('telefon'),
            aktivan: podaci.get('aktivan') === 'on'
        })
    }

    return (
        <>
            <h3>Unos nove terenske jedinice</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv</Form.Label>
                    <Form.Control type="text" name="naziv" required />
                </Form.Group>

                <Form.Group controlId="adresa">
                    <Form.Label>Adresa</Form.Label>
                    <Form.Control type="text" name="adresa" />
                </Form.Group>

                <Form.Group controlId="telefon">
                    <Form.Label>Telefon</Form.Label>
                    <Form.Control type="text" name="telefon" />
                </Form.Group>

                <Form.Group controlId="aktivan">
                    <Form.Check label="Aktivan" name="aktivan" />
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.TERENSKE_JEDINICE} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Dodaj terensku jedinicu
                        </Button>
                    </Col>
                </Row>

            </Form>
        </>
    )
}
