window.onload = function(){
    document.getElementById('infoEtudiant').style.display='none';
    document.getElementById('infoProfesseur').style.display='none';
}

function affEtudiant(){
    document.getElementById('infoEtudiant').style.display='block';
    document.getElementById('infoProfesseur').style.display='none';

}
function affProf(){
    document.getElementById('infoEtudiant').style.display='none';
    document.getElementById('infoProfesseur').style.display='block';

}

