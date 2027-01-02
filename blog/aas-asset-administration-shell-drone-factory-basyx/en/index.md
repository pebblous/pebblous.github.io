---
title: How the AAS Data Standard Fits a Virtual Drone Factory
subtitle: Standard data for 4 drone parts and 3 machines, run on Eclipse BaSyx
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# How the AAS Data Standard Fits a Virtual Drone Factory

_Standard data for 4 drone parts and 3 machines, run on Eclipse BaSyx_

## Executive Summary

> [!callout]
> When a machine from a new vendor joins a production line, the plant rewrites the integration code that connects it to the manufacturing execution system (MES) and the enterprise resource planning (ERP) system. Every machine names, formats and transmits its data differently. The Asset Administration Shell (AAS) is an international standard built to put the data of machines, parts and finished products into one structure that software reads through one API. The International Electrotechnical Commission (IEC) published the structure as IEC 63278-1 in December 2023, and the Industrial Digital Twin Association (IDTA) in Germany publishes the detailed metamodel, the API specification and submodel templates for specific uses.

> Each AAS belongs to one asset, and its data is split into submodels by purpose: nameplate, technical data, handover documents, operating status. Every item carries an identifier from an international dictionary, called a semantic ID, so other software can tell what it means. A registry finds shells and a repository holds their content, so lookups work the same way however many assets there are. Take a made-up drone factory that assembles frames, motors, batteries and flight controllers: the design takes four steps, ending with the finished drone's AAS pointing to the AAS of each part. The drone factory is a teaching scenario. We found no official BaSyx demo that covers drones.

> The Eclipse Foundation's open-source Eclipse BaSyx can host the shells you design. BaSyx v2 is a set of Java servers released under the MIT license, and Docker Compose brings up its repository, registry, discovery service and web interface together. Some points need checking. As of November 2026 the BaSyx Java v2 images are milestone builds that report API service profile 3.0, one version behind the IDTA 3.2 specification released in July 2026. A 2025 paper by researchers in China applied AAS to a drone production line and reported shorter design time, but the full text is paywalled and we could not verify the numbers. The standard fixes the format that carries data. Whether the values inside are correct has to be checked separately.

## 1. A Drone Line With Three Vendors Means Three MES Integrations

Start with an imaginary factory. It assembles small drones from one carbon-fiber frame, four brushless motors, one lithium-polymer battery pack and one flight controller. Three machines stand in sequence: Company A's frame assembler, Company B's motor-mounting robot and Company C's battery tester. All company names and figures are examples.

Each machine exports data its own way. The frame assembler publishes its status through an OPC UA server, the motor robot uses the maker's proprietary REST API, and the battery tester drops its results into CSV files. Even "operating time" arrives as `RunTime`, an integer in seconds, from one machine and as `op_hours`, a decimal in hours, from another. The MES engineer writes an adapter for each machine and maintains a separate mapping table to align item names and units. When a fourth machine arrives, the work starts over.

Parts have the same problem. The motor supplier sends its datasheet as a PDF, and the battery supplier emails its safety certificate. To find out which four serial-numbered motors went into a finished drone, someone has to dig through MES work records. AAS was designed to solve both problems, inconsistent machine data formats and scattered part histories, with a single structure. Plattform Industrie 4.0, a German government-backed initiative, first proposed the concept with the goal of Plug-and-Produce: plug a machine into the line and start producing right away.

## 2. The AAS Structure Defined by IEC 63278-1 and the IDTA Specifications

The AAS existed in a German specification before it became an international standard. The Reference Architectural Model Industrie 4.0 (RAMI 4.0), which Plattform Industrie 4.0 issued as DIN SPEC 91345 in 2016, called a physical asset together with its AAS an "Industrie 4.0 component." The idea was that an asset needs a digital representation attached to it before it can exchange data with other systems. The IEC took on the job of turning that concept into an international standard.

In December 2023, IEC Technical Committee 65 (TC 65) published the first edition of IEC 63278-1, _Asset Administration Shell for industrial applications – Part 1: Asset Administration Shell structure_. According to its scope, the standard defines the structure of the AAS, a standardized digital representation of an asset, and the AAS provides consistent access to information and services. Europe adopted it as EN IEC 63278-1 in January 2024, and Germany as DIN EN IEC 63278-1 in September 2024. An asset here means anything a company values and manages: machines, components, products, software.

The concrete data formats come from the IDTA, founded in 2020 by the German Mechanical Engineering Industry Association (VDMA), the German Electrical and Electronic Manufacturers' Association (ZVEI) and others. It publishes the AAS specification in five parts. Part 1, the metamodel, defines the elements and attributes that make up an AAS. Part 2, the API, defines how to read and write that data over HTTP. The IDTA Part 1 metamodel document states that the general concept and structure of the AAS are set out in IEC 63278-1, and it takes many of its definitions from that standard. Version 3.2 of Parts 1 and 2 came out in July 2026.

The metamodel has three layers. At the top, the AAS represents one asset and carries a globally unique identifier (`id`). Its asset information (`assetInformation`) records which physical thing the shell refers to. It can hold a global asset ID for the asset as a whole alongside company-specific asset IDs such as serial numbers. The asset kind (`assetKind`) is either Type or Instance: motor model M-2207 as a whole is a type, and the single motor with serial number SN-0001 is an instance. Below the shell, submodels hold the actual data.

Here are the three layers side by side.

| Layer | What it holds | Drone factory example |
| --- | --- | --- |
| AAS (shell) | Represents one asset. Global identifier, asset information, list of submodel references | AAS of motor SN-0001 |
| Submodel | A data bundle for one purpose, with its own identifier and semantic ID | Nameplate, technical data, handover documents |
| Submodel element | A single value (Property), a group (Collection), a list (List), a file (File), an executable function (Operation), a relationship to another element, and more | Manufacturer name, maximum thrust, datasheet PDF |

AAS content is serialized as JSON, XML or RDF. To ship it together with attached files, there is a package format called AASX. When a supplier delivers an AASX file with a part, the receiver uploads it to its own AAS server and reads it through the same API.

## 3. IDTA 02006 Digital Nameplate, 02003 Technical Data and What Submodel Templates Do

Anyone can create a submodel, but if every company builds its own for the same purpose, much of the point of AAS is lost. So the IDTA runs member working groups that publish standard submodel templates for specific uses. A template specifies which items appear, along with each item's name (`idShort`), data type, whether it is mandatory, and its semantic ID. The templates are published in version folders in the official IDTA repository, admin-shell-io/submodel-templates.

Against the two problems from Section 1, each template does a different job. The nameplate and technical data templates put item names and units, which varied from machine to machine and part to part, into one frame. Handover documentation attaches datasheets and certificates, once scattered across PDFs and emails, to the asset itself. The bill-of-materials template records which parts went into a finished drone inside the AAS rather than in MES work records.

The drone factory design uses four templates. Version numbers follow the IDTA documents and the official repository.

| Template | What it holds | Version |
| --- | --- | --- |
| IDTA 02006 Digital Nameplate | Nameplate data such as manufacturer, product name, serial number, year of manufacture and certification marks | 3.0 (2024-11), 3.0.1 bug fix (2025-10) |
| IDTA 02003 Technical Data | A common frame for product classification and technical properties | 2.0 series (repository 2.0.4) |
| IDTA 02004 Handover Documentation | Handover documents such as manuals and certificates, based on VDI 2770 Part 1 | 2.0 (2025-06) |
| IDTA 02011 Hierarchical Structures enabling Bills of Material | Part-of relationships between assets (bill of materials) | 1.1 (2024-06) |

The semantic ID fixes what an item means. It is an identifier from ECLASS, the international product classification dictionary, or from the IEC Common Data Dictionary (CDD), or a URI defined by the IDTA. The nameplate's manufacturer-name item, for example, uses the ECLASS identifier `0173-1#02-AAO677#002` as its semantic ID. If one company labels the item `ManufacturerName` and another labels it `Hersteller`, software treats them as the same thing as long as the semantic ID matches. This is how AAS handles the mismatch between `RunTime` and `op_hours` in Section 1.

Items missing from the templates are defined by hand. When no public dictionary has a suitable identifier, as with a drone motor's maximum thrust, the company writes a Concept Description under a URI it owns (for example `https://example.com/ids/cd/MaxThrust`) and uses that URI as the semantic ID. Such an item works inside the company, but other companies can only interpret it if the concept description travels with it.

## 4. AAS Registry, Repository and Discovery: Three Services That Find and Store Shells

Part 2 of the IDTA specification, the API, defines where AAS data lives and how to find it. A repository stores the actual content of shells and submodels and returns it on request. A registry holds descriptors instead of content. A descriptor records the address (endpoint) where a given AAS or submodel can be reached. A discovery service takes an asset ID, such as a serial number, and returns the identifier of that asset's AAS.

In the drone factory, a lookup runs in this order. A worker scans the serial number SN-0001 on a motor, and the discovery service returns the AAS identifier. The registry gives the address of the repository that holds that AAS and its submodels, and the repository returns the nameplate and technical data. The same sequence works if the motor supplier keeps the repository on its own server and the drone factory only lists the address in its registry. Repositories can be split across companies, so the data never has to be gathered in one place while the lookup method stays the same.

The table below has two repository rows because the specification defines the AAS repository and the submodel repository separately. Shells and submodels can sit on different servers. The BaSyx AAS Environment covered in Section 5 combines both in one server.

These are the main Part 2 API paths for the three services.

| Service | Main path | Returns |
| --- | --- | --- |
| AAS repository | `GET /shells/{aasId}` | The AAS and its list of submodel references |
| Submodel repository | `GET /submodels/{smId}/$value` | A lightweight JSON of submodel values only |
| AAS and submodel registries | `GET /shell-descriptors`, `GET /submodel-descriptors` | Identifiers and endpoint addresses |
| Discovery | `GET /lookup/shells?assetIds=…` | AAS identifiers matching an asset ID |

AAS and submodel identifiers in a path are not inserted as-is. They are encoded in base64url, the URL-safe alphabet from RFC 4648, because identifiers are often URIs such as `https://…` that contain slashes. The path to an element inside a submodel (`idShortPath`) uses ordinary URL encoding instead of base64url. This is the spot where first API calls most often go wrong.

## 5. Eclipse BaSyx v2: A Set of AAS Servers Started With Docker Compose

Eclipse BaSyx is an open-source AAS implementation developed under the Eclipse Foundation. According to the Java server SDK repository (eclipse-basyx/basyx-java-server-sdk), v2 provides an AAS repository, a submodel repository, a concept description repository, an AAS Environment that combines those three in one server, an AAS registry, a submodel registry, an AAS discovery service and an AASX file server. The repository lists its license as MIT, in-memory and MongoDB as storage backends, and MQTT as an integration feature. The 1.x line was licensed under the EPL. The same project also maintains a Python SDK, a Go server and a Vue.js web interface, the AAS Web UI.

The Docker Compose examples in the BaSyx wiki and in a hands-on tutorial published in December 2026 (iotdigitaltwinplm.com) bring up five services on the ports below. Inside the containers, the registries use 8080 and the AAS Environment and discovery service use 8081; only the host ports differ. Registry ports vary between examples (8080, 8082, 8083), so they must match the web interface settings.

| Service | Docker image | Host port (example) |
| --- | --- | --- |
| AAS Environment (shell, submodel and concept description repositories) | `eclipsebasyx/aas-environment` | 8081 |
| AAS registry | `eclipsebasyx/aas-registry-log-mongodb` or `-log-mem` | 8082 |
| Submodel registry | `eclipsebasyx/submodel-registry-log-mongodb` | 8083 |
| AAS discovery | `eclipsebasyx/aas-discovery` | 8084 |
| AAS Web UI | `eclipsebasyx/aas-gui` | 3000 |

Two settings are easy to miss. First, if the AAS Environment configuration sets `basyx.aasrepository.feature.registryintegration` and `basyx.submodelrepository.feature.registryintegration` to the registry addresses, uploading an AAS to the repository creates its registry descriptors automatically. Discovery is not filled in automatically; the pairs of asset ID and AAS identifier have to be registered separately. Second, because the web interface calls the servers from the browser, the web interface address (for example `http://localhost:3000`) must be added to `basyx.cors.allowed-origins` in the AAS Environment.

Once the servers are up, you can create shells directly in the AAS Web UI. According to the BaSyx wiki, its AAS Editor creates a new shell from "Create AAS" in the AAS list menu and adds, edits and deletes submodels and submodel elements in a tree view. An AASX file from a supplier is uploaded through the AAS Environment's `POST /upload`.

Check versions before relying on features. According to the same tutorial, the BaSyx Java v2 image `2.0.0-milestone-17`, released on November 23, 2026, reports AAS API service profile 3.0. The latest IDTA specification is 3.2, so before using anything that exists only in 3.2, read the server's `/description` response first. The tutorial also recommends pinning an exact milestone version rather than the `SNAPSHOT` tag.

## 6. Designing AAS for the Virtual Drone Factory in Four Steps, From Asset List to Bill of Materials

Now the virtual drone factory from Section 1 gets its shells. We found no official BaSyx demo that covers drones; the design below is an invented example that puts the specifications and templates from Sections 2 to 5 into one flow. Identifiers use the placeholder domain `example.com`.

### 6.1. Step 1: List the Assets and Fix an Identifier Scheme

First, count the assets that need an AAS. Each drone has seven part instances (one frame, four motors, one battery, one flight controller) plus the finished product, and the line has three machines. Each part model gets one type AAS, and every unit produced gets an instance AAS. Set the identifier scheme at the start and do not change it. For example, a motor instance AAS could be `https://example.com/ids/aas/motor/SN-0001` and its nameplate submodel `https://example.com/ids/sm/motor/SN-0001/nameplate`. Changing identifiers later breaks every reference stored in other shells.

### 6.2. Step 2: Choose Submodels for Each Asset

Next, decide which submodels each asset carries. The rule is to use an IDTA template when one exists and build your own only when it does not. The drone factory example assigns them as follows.

| Asset | Standard templates | Custom submodels (example) |
| --- | --- | --- |
| Motor (4 instances) | Nameplate (02006), Technical Data (02003), Handover Documentation (02004) | Mounting torque record |
| Battery pack | Nameplate, Technical Data, Handover Documentation (safety certificate) | Tester results (voltage, internal resistance) |
| Frame, flight controller | Nameplate, Technical Data | Firmware version (flight controller) |
| Three machines | Nameplate, Handover Documentation (manuals) | Operating status (running or idle, cumulative operating time), start-job function (Operation) |
| Finished drone | Nameplate, Bill of Materials (02011) | Pre-shipment flight test results |

Items in custom submodels also carry semantic IDs. Below is the maximum-thrust item in the motor's technical data, written in AAS JSON. The value of 1,250 g is an example, and the semantic ID points to a concept description under a company URI, as in Section 3.

```
{
  "modelType": "Property",
  "idShort": "MaxThrust",
  "valueType": "xs:double",
  "value": "1250",
  "semanticId": {
    "type": "ExternalReference",
    "keys": [
      { "type": "GlobalReference",
        "value": "https://example.com/ids/cd/MaxThrust" }
    ]
  }
}
```

The unit goes in the concept description, not next to the value. That creates an agreement: every AAS using the same semantic ID follows the same unit, grams.

### 6.3. Step 3: Point the Finished Product's AAS to Its Parts

Each finished drone's AAS gets an IDTA 02011 bill-of-materials submodel. The template places part nodes under an entry point (EntryNode) and links nodes with HasPart and IsPartOf relationships. A SameAs relationship connects a part node to the structure submodel inside that part's own AAS. The IDTA FAQ document explains that these relationships hold between assets, not between shells.

The structure submodel of drone DR-0001 has seven nodes attached by HasPart: the frame, motors SN-0001 to SN-0004, the battery and the flight controller. Each node carries the part's global asset ID, so software can follow it through discovery and the registry to the nameplate and handover documents of every part. Starting from one drone, a few API calls reveal which supplier's motors, with which serial numbers, went into it. This structure is how AAS solves the scattered part history problem from Section 1.

The diagram shows how the finished product, part and machine shells relate to the three services.

*▲ AAS layout of the virtual drone factory. Company names and serial numbers are examples, not taken from an existing BaSyx demo | Original diagram by Pebblous*

### 6.4. Step 4: Connect Live Data and Functions to the Machine Shells

Finally, the machine shells get live data. A nameplate and manual are written once and rarely change, but running status and cumulative operating time change every second. The setup needs a connector that periodically writes values the machines publish over OPC UA or MQTT into the items of the AAS operating status submodel. The BaSyx project has a DataBridge component for this role, and the Java server SDK includes blueprints for submodels whose values come from external devices (Type 2 and Type 3 Submodel blueprints).

What a machine can do is exposed as an Operation element. If the motor robot's AAS carries an Operation that takes a drone serial number as input and starts the mounting job, the MES can start the job through the AAS API without knowing Company B's proprietary API. Once all three machines work this way, adding a fourth only requires the MES to find the new machine's AAS in the registry and call it through the same paths. The structure holds only if machine suppliers deliver an AAS with nameplate, operating status and job-function submodels along with the machine.

## 7. MBD-AAS Research on a UAV Production Line, Virtual-Factory and the Battery Passport

Research exists on applying AAS to a drone production line. In January 2025, Quanbo Lu, Mei Li and Dong Zhu published a paper in the International Journal of Computer Integrated Manufacturing (vol. 38, no. 11, pp. 1560–1576) proposing a model-based definition-assisted AAS, or MBD-AAS. According to the abstract, it addresses how a lack of interoperability between machines slows the reconfiguration of smart production lines. The proposal uses 3D models carrying design information (MBD) to simplify AAS configuration and support plug-and-produce. The authors tested the method on the design of an unmanned aerial vehicle (UAV) production line and reported improved AAS interoperability and shorter design time. The full text is paywalled, so we could not verify figures such as the size of the reduction.

There is also a public project that runs an entire virtual factory on BaSyx. Virtual-Factory, by GitHub user aaronzi, is a 3D virtual factory for training, education and AI agent research. According to its repository, the product is an ISO 15552 pneumatic cylinder, not a drone. A conveyor moves the cylinders, a color sensor checks for a red protective cap, and a UR5e robot sorts good parts from defective ones. Every machine, product type and workpiece has an AAS built from IDTA submodel templates. The 3D environment runs on Godot 4.7, data moves over MQTT, the AAS server is BaSyx Go, workflows are in BPMN, and the license is Apache-2.0. For readers who want to run a design like the one in Section 6, it is the closest public example.

Industrial adoption is showing up first in batteries. In February 2026, the IDTA and the automotive data alliance Catena-X released a use case guideline for the digital battery passport. The guideline builds the battery passport on AAS, using the Digital Nameplate (02006) 3.0, Handover Documentation (02004) 2.0 and Product Carbon Footprint (02023) 1.0 templates as its base. It fills the battery passport required by the EU Battery Regulation with AAS submodels. The battery AAS in the drone factory example uses the same templates, so adding passport items later will not require changing its structure.

## 8. Why Pebblous Is Watching: The Quality of the Values Inside an AAS

AAS aligns the format and meaning of data and the way to find it. It does not determine whether the values inside are correct. If a motor nameplate submodel lists a maximum thrust that differs from the datasheet, or a battery tester's measurement is wrong because of a sensor calibration error, the AAS API still returns that value faithfully in the same format. It is easy to mistake "reads cleanly through a standard API" for "can be trusted."

Pebblous diagnoses the quality of data used to train and run AI. As physical AI starts learning from factory machine and part data, AAS submodels become a main entry point for that data. Checks such as comparing value distributions across items that share a semantic ID, or confirming that HasPart relationships in a bill-of-materials submodel match actual production records, can only be automated when a standard structure exists. Verifying the accuracy, freshness and completeness of values in the places where AAS has already aligned the format is why Pebblous follows this standard.

## References

### Standards and Specifications

- 1.IEC. (2023-12). "[IEC 63278-1:2023 Asset Administration Shell for industrial applications – Part 1: Asset Administration Shell structure](https://standards.iteh.ai/catalog/standards/iec/5795e2c4-f0b7-4d62-ba93-8b2f9216543d/iec-63278-1-2023)." IEC TC 65.
- 2.IDTA. (2023-06). "[Specification of the Asset Administration Shell – Part 1: Metamodel (IDTA-01001-3-0)](https://industrialdigitaltwin.org/wp-content/uploads/2023/06/IDTA-01001-3-0_SpecificationAssetAdministrationShell_Part1_Metamodel.pdf)." Industrial Digital Twin Association.
- 3.IDTA. (2025-10). "[IDTA 02006-3-0-1 Digital Nameplate for Industrial Equipment](https://industrialdigitaltwin.org/wp-content/uploads/2025/10/IDTA-02006-3-0-1_Submodel_Digital-Nameplate.pdf)."
- 4.IDTA. (2025-06). "[IDTA 02004-2-0 Handover Documentation](https://industrialdigitaltwin.org/en/wp-content/uploads/sites/2/2025/07/IDTA-02004-2-0_Submodel_Handover-Documentation.pdf)."
- 5.IDTA. (2024-06). "[IDTA 02011-1-1 Hierarchical Structures enabling Bills of Material](https://industrialdigitaltwin.org/wp-content/uploads/2024/06/IDTA-02011-1-1_Submodel_HierarchicalStructuresEnablingBoM.pdf)."
- 6.IDTA. "[admin-shell-io/submodel-templates](https://github.com/admin-shell-io/submodel-templates)." GitHub. List of published templates including IDTA 02003 Technical Data, accessed 2027-01-02.
- 7.IDTA and Catena-X. (2026-02). "[Digital Battery Passport – Use Case Guideline of the AAS](https://industrialdigitaltwin.org/wp-content/uploads/2026/02/IDTA_Catena-X_Guideline_Digital_Battery_Passport.pdf)."

### Open Source and Official Documentation

- 8.Eclipse BaSyx. "[eclipse-basyx/basyx-java-server-sdk](https://github.com/eclipse-basyx/basyx-java-server-sdk)." GitHub. MIT License, accessed 2027-01-02.
- 9.Eclipse BaSyx. "[AAS Environment](https://wiki.basyx.org/en/latest/content/user_documentation/basyx_components/v2/aas_environment/index.html)." BaSyx Wiki.
- 10.Eclipse BaSyx. "[AAS Web UI](https://wiki.basyx.org/en/latest/content/user_documentation/basyx_components/web_ui/index.html)." BaSyx Wiki.
- 11.aaronzi. "[Virtual-Factory: Virtual Factory Simulation Environment for AAS and Agents](https://github.com/aaronzi/Virtual-Factory)." GitHub. Apache-2.0, accessed 2027-01-02.

### Academic and Tutorial Sources

- 12.Lu, Q., Li, M., & Zhu, D. (2025). "[Model-based definition-assisted asset administration shell as enabler for smart production line](https://doi.org/10.1080/0951192X.2025.2452602)." International Journal of Computer Integrated Manufacturing, 38(11), 1560–1576.
- 13.IoT Digital Twin PLM. (2026-12). "[Asset Administration Shell Tutorial with Eclipse BaSyx](https://iotdigitaltwinplm.com/asset-administration-shell-basyx-tutorial-2026/)." iotdigitaltwinplm.com.
